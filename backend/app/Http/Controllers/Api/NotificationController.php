<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Notification;
use App\Support\ApiMessage;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /**
     * Daftar notifikasi user yang sedang login.
     */
    public function index(Request $request)
    {
        $notifications = Notification::where('user_id', $request->user()->id)
            ->with(['booking:id,lab_id,user_id,status,date,start_time,end_time,rejection_reason', 'booking.lab:id,name', 'booking.user:id,name'])
            ->orderBy('created_at', 'desc')
            ->paginate($request->integer('per_page', 15));

        if ($request->getPreferredLanguage(['en', 'id']) === 'en') {
            $notifications->getCollection()->transform(function (Notification $notification) {
                $booking = $notification->booking;
                $labName = $booking?->lab?->name ?? 'laboratory';
                $date = $booking?->date ? substr((string) $booking->date, 0, 10) : '';
                $start = $booking?->start_time ? substr((string) $booking->start_time, 0, 5) : '';
                $end = $booking?->end_time ? substr((string) $booking->end_time, 0, 5) : '';
                $slot = trim($date.' ('.$start.'-'.$end.')');

                [$notification->title, $notification->message] = match ($notification->type) {
                    Notification::TYPE_BOOKING_CREATED => [
                        'New Booking Request',
                        'A booking for '.$labName.' by '.($booking?->user?->name ?? 'a user').' on '.$slot.' is awaiting approval.',
                    ],
                    Notification::TYPE_BOOKING_APPROVED => [
                        'Booking Approved',
                        'Your booking for '.$labName.' on '.$slot.' has been approved.',
                    ],
                    Notification::TYPE_BOOKING_REJECTED => [
                        'Booking Rejected',
                        'Your booking for '.$labName.' on '.$slot.' was rejected.'.($booking?->rejection_reason ? ' Reason: '.$booking->rejection_reason : ''),
                    ],
                    Notification::TYPE_BOOKING_CANCELLED => [
                        'Booking Cancelled',
                        'The booking for '.$labName.' on '.$date.' was cancelled.',
                    ],
                    default => [$notification->title, $notification->message],
                };

                return $notification;
            });
        }

        return response()->json([
            'data' => $notifications->items(),
            'meta' => [
                'current_page' => $notifications->currentPage(),
                'last_page' => $notifications->lastPage(),
                'total' => $notifications->total(),
                'from' => $notifications->firstItem(),
                'to' => $notifications->lastItem(),
            ],
        ]);
    }

    /**
     * Jumlah notifikasi belum dibaca.
     */
    public function unreadCount(Request $request)
    {
        $count = Notification::where('user_id', $request->user()->id)
            ->where('is_read', false)
            ->count();

        return response()->json(['count' => $count]);
    }

    /**
     * Tandai satu notifikasi sudah dibaca.
     */
    public function markAsRead(Request $request, Notification $notification)
    {
        if ($notification->user_id !== $request->user()->id) {
            return response()->json(['message' => ApiMessage::text($request, 'Akses ditolak.', 'Access denied.')], 403);
        }

        $notification->markAsRead();

        return response()->json(['message' => ApiMessage::text($request, 'Notifikasi ditandai sudah dibaca.', 'Notification marked as read.')]);
    }

    /**
     * Tandai semua notifikasi sudah dibaca.
     */
    public function markAllAsRead(Request $request)
    {
        Notification::where('user_id', $request->user()->id)
            ->where('is_read', false)
            ->update(['is_read' => true]);

        return response()->json(['message' => ApiMessage::text($request, 'Semua notifikasi ditandai sudah dibaca.', 'All notifications marked as read.')]);
    }
}
