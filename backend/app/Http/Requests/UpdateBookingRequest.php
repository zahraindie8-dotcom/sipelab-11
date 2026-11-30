<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
class UpdateBookingRequest extends FormRequest
{
    /**
     * Pemilik booking atau admin boleh mengubah.
     */
    public function authorize(): bool
    {
        $booking = $this->route('booking');
        return $this->user()?->isAdmin()
            || $booking->user_id === $this->user()?->id;
    }
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\Rule|array|string>
     */
    public function rules(): array
    {
        return [
            'lab_id' => ['sometimes', 'integer', 'exists:labs,id'],
            'kelas' => ['sometimes', 'string', 'max:100'],
            'jurusan' => ['sometimes', 'string', 'max:150'],
            'date' => ['sometimes', 'date_format:Y-m-d', 'after_or_equal:today'],
            'start_time' => ['sometimes', 'date_format:H:i'],
            'end_time' => ['sometimes', 'date_format:H:i', 'after:start_time'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ];
    }
    public function messages(): array
    {
        if ($this->getPreferredLanguage(['en', 'id']) === 'en') {
            return [
                'lab_id.exists' => 'The selected laboratory could not be found.',
                'kelas.max' => 'Class may not exceed 100 characters.',
                'jurusan.max' => 'Major may not exceed 150 characters.',
                'date.date_format' => 'The date must use the YYYY-MM-DD format.',
                'date.after_or_equal' => 'The date cannot be in the past.',
                'end_time.after' => 'End time must be later than start time.',
            ];
        }

        return [
            'lab_id.exists' => 'Lab yang dipilih tidak ditemukan.',
            'kelas.max' => 'Kelas maksimal 100 karakter.',
            'jurusan.max' => 'Jurusan maksimal 150 karakter.',
            'date.date_format' => 'Format tanggal tidak valid (YYYY-MM-DD).',
            'date.after_or_equal' => 'Tanggal tidak boleh di masa lalu.',
            'end_time.after' => 'Jam selesai harus setelah jam mulai.',
        ];
    }
}
