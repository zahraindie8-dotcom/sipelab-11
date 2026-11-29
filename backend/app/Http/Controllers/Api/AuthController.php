<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use App\Support\ApiMessage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Login dan terbitkan token Sanctum.
     */
    public function login(LoginRequest $request)
    {
        $validated = $request->validated();

        $user = User::where('email', $validated['email'])->first();

        if (! $user || ! Hash::check($validated['password'], $user->password)) {
            throw ValidationException::withMessages([
                'email' => [ApiMessage::text($request, 'Email atau password salah.', 'The email or password is incorrect.')],
            ]);
        }

        // Cek apakah email sudah diverifikasi
        if (! $user->hasVerifiedEmail()) {
            throw ValidationException::withMessages([
                'email' => [ApiMessage::text($request, 'Email belum diverifikasi. Silakan cek inbox Anda untuk kode verifikasi.', 'Your email has not been verified. Check your inbox for the verification code.')],
            ]);
        }

        // Hapus seluruh token lama agar satu akun hanya memiliki
        // satu sesi aktif pada satu waktu.
        $remember = $validated['remember'] ?? false;
        $user->tokens()->delete();
        // Buat token API menggunakan Sanctum.
        $newToken = $user->createToken('api-token');
        if (! empty($remember)) {
            try {
                $accessToken = $newToken->accessToken;
                if ($accessToken) {
                    $accessToken->expires_at = now()->addDays(30);
                    $accessToken->save();
                }
            } catch (\Throwable $e) {
                // Kolom expires_at tidak ada — lanjutkan tanpa expiry.
            }
        }

        $plain = $newToken->plainTextToken;

        return response()->json([
            'message' => ApiMessage::text($request, 'Login berhasil.', 'Signed in successfully.'),
            'token' => $plain,
            'user' => new UserResource($user),
            'remember' => (bool) $remember,
        ]);
    }

    /**
     * Register akun baru (role otomatis: siswa).
     */
public function register(RegisterRequest $request)
{
    $validated = $request->validated();

    $username = $validated['username'] ?? \Illuminate\Support\Str::before(
        $validated['email'],
        '@'
    );

    $username = preg_replace('/[^A-Za-z0-9_-]/', '', $username);
    $username = substr($username ?: 'user', 0, 50);

    $baseUsername = $username;
    $counter = 1;

    while (User::where('username', $username)->exists()) {
        $suffix = (string) $counter++;
        $username = substr($baseUsername, 0, 50 - strlen($suffix)) . $suffix;
    }

    $user = User::create([
        'name' => $validated['name'],
        'username' => $username,
        'email' => $validated['email'],
        'password' => $validated['password'],
        'role' => $validated['role'] ?? 'siswa',
    ]);

    // Kirim email verifikasi
    try {
        $token = \Illuminate\Support\Str::random(6);
        $user->update(['remember_token' => $token]);
        \Mail::to($user->email)->send(new \App\Mail\VerifyEmail($user, $token));
    } catch (\Exception $e) {
        \Log::warning('Gagal mengirim email verifikasi: ' . $e->getMessage());
    }

    return response()->json([
        'message' => ApiMessage::text($request, 'Registrasi berhasil. Silakan cek email Anda untuk kode verifikasi.', 'Registration successful. Check your email for the verification code.'),
        'user' => new UserResource($user),
    ], 201);
}

    /**
     * Data user yang sedang login.
     */
    public function user(Request $request)
    {
        return new UserResource($request->user());
    }

    /**
     * Logout: hapus token aktif.
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => ApiMessage::text($request, 'Logout berhasil.', 'Signed out successfully.'),
        ]);
    }
}
