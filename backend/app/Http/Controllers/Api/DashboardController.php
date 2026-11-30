<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookingResource;
use App\Models\Booking;
use App\Models\Lab;
use App\Models\Notification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Statistik ringkas untuk halaman dashboard.
     *
     * Respons dibuat sadar-peran (admin / guru / siswa) sehingga tiap dashboard
     * menampilkan konten yang berbeda:
     * - admin : statistik seluruh sekolah + penggunaan lab + aktivitas terbaru
     * - guru  : antrian persetujuan + statistik seluruh booking + penggunaan lab
     * - siswa : statistik & jadwal booking miliknya sendiri
     */
    public function index(Request $request)
    {
        $user = $request->user();
        $isGuru = $user->role === 'guru';
        $period = $isGuru && in_array($request->query('period'), ['30d', '3m', '6m', '1y', 'all'], true)
            ? $request->query('period')
            : ($isGuru ? '6m' : 'all');
        $rangeStart = $isGuru ? match ($period) {
            '30d' => now()->subDays(29)->startOfDay(),
            '3m' => now()->startOfMonth()->subMonths(2),
            '6m' => now()->startOfMonth()->subMonths(5),
            '1y' => now()->startOfMonth()->subMonths(11),
            default => null,
        } : null;

        // Basis query booking sesuai peran: siswa hanya melihat booking miliknya.
        $bookingQuery = Booking::query()
            ->when(! $user->canApprove(), fn ($q) => $q->where('user_id', $user->id));

        $periodQuery = (clone $bookingQuery)
            ->when($rangeStart, fn ($q) => $q->where('created_at', '>=', $rangeStart));

        $totalBookings = (clone $periodQuery)->count();
        $pendingCount = (clone $periodQuery)->where('status', Booking::STATUS_PENDING)->count();
        $approvedCount = (clone $periodQuery)->where('status', Booking::STATUS_APPROVED)->count();
        $completedCount = (clone $periodQuery)->where('status', Booking::STATUS_COMPLETED)->count();
        $rejectedCount = (clone $periodQuery)->where('status', Booking::STATUS_REJECTED)->count();
        $cancelledCount = (clone $periodQuery)->where('status', Booking::STATUS_CANCELLED)->count();

        $roleCounts = [
            'guru' => (clone $periodQuery)->whereHas('user', fn ($q) => $q->where('role', 'guru'))->count(),
            'siswa' => (clone $periodQuery)->whereHas('user', fn ($q) => $q->where('role', 'siswa'))->count(),
        ];

        // Total penggunaan lab (jumlah booking disetujui) per lab.

$labUsage = Lab::withCount([
            'bookings as approved_count' => fn ($q) =>
                $q->when(
                    $isGuru,
                    fn ($q) => $q->whereIn('status', [Booking::STATUS_APPROVED, Booking::STATUS_COMPLETED]),
                    fn ($q) => $q->where('status', Booking::STATUS_APPROVED)
                )
                    ->when($rangeStart, fn ($q) => $q->where('created_at', '>=', $rangeStart))
                    ->when(! $user->canApprove(), fn ($q) => $q->where('user_id', $user->id)),
        ])->orderByDesc('approved_count')->get()->map(fn ($lab) => [

            'id' => $lab->id,
            'name' => $lab->name,
            'code' => $lab->code,
            'capacity' => $lab->capacity,
            'approved_count' => (int) $lab->approved_count,
        ]);

        // Aktivitas terbaru: 5 booking terakhir.
        $recentBookings = (clone $bookingQuery)
            ->with(['user', 'lab', 'report'])
            ->latest()
            ->limit(5)
            ->get();

        // Antrian persetujuan tersedia pada menu Persetujuan; dashboard Guru tidak menduplikasinya.
        $pendingApprovals = $user->role === 'admin'
            ? Booking::with(['user', 'lab', 'report'])
                ->where('status', Booking::STATUS_PENDING)
                ->latest()
                ->limit(5)
                ->get()
            : collect();

        // Jadwal yang akan datang (siswa): booking disetujui miliknya.
        $upcomingBookings = $user->role === 'siswa'
            ? (clone $bookingQuery)
                ->with(['user', 'lab', 'report'])
                ->where('status', Booking::STATUS_APPROVED)
                ->where('date', '>=', now()->toDateString())
                ->orderBy('date')
                ->orderBy('start_time')
                ->limit(5)
                ->get()
            : collect();

        // Jumlah notifikasi belum dibaca
        $unreadNotifications = Notification::where('user_id', $user->id)
            ->where('is_read', false)
            ->count();

        // Mini chart data: booking count per day (last 7 days)
        $dailyBookingsMap = (clone $bookingQuery)
            ->where('created_at', '>=', now()->subDays(6)->startOfDay())
            ->select(
                DB::raw('DATE(created_at) as day'),
                DB::raw('COUNT(*) as total'),
            )
            ->groupBy('day')
            ->pluck('total', 'day')
            ->toArray();

        $miniChartData = [];
        for ($i = 6; $i >= 0; $i--) {
            $day = now()->subDays($i)->toDateString();
            $miniChartData[] = (int) ($dailyBookingsMap[$day] ?? 0);
        }

        // Grafik mingguan untuk 30 hari atau bulanan untuk periode lebih panjang.
        $trend = [];
        if ($period === '30d') {
            for ($i = 3; $i >= 0; $i--) {
                $from = now()->subWeeks($i)->startOfWeek();
                $to = (clone $from)->endOfWeek()->endOfDay();
                $trend[] = [
                    'label' => $from->format('d M'),
                    'total' => (clone $periodQuery)->whereBetween('created_at', [$from, $to])->count(),
                ];
            }
        } else {
            $monthCount = $period === '3m' ? 3 : ($period === '6m' ? 6 : 12);
            for ($i = $monthCount - 1; $i >= 0; $i--) {
                $from = now()->startOfMonth()->subMonths($i);
                $to = (clone $from)->endOfMonth();
                $trend[] = [
                    'label' => $from->translatedFormat('M y'),
                    'total' => (clone $periodQuery)->whereBetween('created_at', [$from, $to])->count(),
                ];
            }
        }

        return response()->json([
            'stats' => [
                'total_labs' => Lab::count(),
                'total_bookings' => $totalBookings,
                'pending' => $pendingCount,
                'approved' => $approvedCount,
                'completed' => $completedCount,
                'rejected' => $rejectedCount,
                'cancelled' => $cancelledCount,
                'by_role' => $roleCounts,
            ],
            'period' => $period,
            'trend' => $trend,
            'lab_usage' => $labUsage,
            // Gunakan map() alih-alih BookingResource::collection() agar data
            // dikembalikan sebagai array plain, bukan dibungkus { data: [...] }.
            'recent_bookings' => $recentBookings->map(fn ($b) => new BookingResource($b)),
            'pending_approvals' => $pendingApprovals->map(fn ($b) => new BookingResource($b)),
            'upcoming_bookings' => $upcomingBookings->map(fn ($b) => new BookingResource($b)),
            'unread_notifications' => $unreadNotifications,
            'mini_chart_data' => $miniChartData,
        ]);
    }
}
