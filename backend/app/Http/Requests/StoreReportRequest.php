<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreReportRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'booking_id' => [
                'required',
                'integer',
                'exists:bookings,id',
            ],

            'before' => [
                'nullable',
                'array',
                'min:1',
                'max:25',
            ],
            'before.*' => [
                'required',
                'file',
                'mimes:jpeg,jpg,png,mp4,mov,webm',
                'max:5120',
            ],

            'after' => [
                'nullable',
                'array',
                'min:1',
                'max:25',
            ],
            'after.*' => [
                'required',
                'file',
                'mimes:jpeg,jpg,png,mp4,mov,webm',
                'max:5120',
            ],

            'photo' => [
                'required_without_all:before,after',
                'file',
                'mimes:jpeg,jpg,png,mp4,mov,webm',
                'max:5120',
            ],

            'description' => [
                'required',
                'string',
                'max:2000',
            ],
        ];
    }

    public function messages(): array
    {
        if ($this->getPreferredLanguage(['en', 'id']) === 'en') {
            return [
                'booking_id.required' => 'Please select a borrowing.',
                'booking_id.exists' => 'The selected borrowing could not be found.',
                'before.array' => 'The Before files are invalid.',
                'before.min' => 'At least one Before file is required.',
                'before.max' => 'You can upload up to 25 Before files.',
                'before.*.file' => 'A Before file is invalid.',
                'before.*.mimes' => 'Before files must be JPG, JPEG, PNG, MP4, MOV, or WEBM.',
                'before.*.max' => 'Each Before file must not exceed 5 MB.',
                'after.array' => 'The After files are invalid.',
                'after.min' => 'At least one After file is required.',
                'after.max' => 'You can upload up to 25 After files.',
                'after.*.file' => 'An After file is invalid.',
                'after.*.mimes' => 'After files must be JPG, JPEG, PNG, MP4, MOV, or WEBM.',
                'after.*.max' => 'Each After file must not exceed 5 MB.',
                'photo.file' => 'The report photo is invalid.',
                'photo.mimes' => 'The report photo must be JPG, JPEG, PNG, MP4, MOV, or WEBM.',
                'photo.max' => 'The report photo must not exceed 5 MB.',
                'photo.required_without_all' => 'A report photo is required when Before or After files are not provided.',
                'description.required' => 'Activity description is required.',
                'description.max' => 'Activity description may not exceed 2,000 characters.',
            ];
        }

        return [
            'booking_id.required' => 'Borrowing wajib dipilih.',
            'booking_id.exists' => 'Borrowing tidak ditemukan.',
            'before.array' => 'Data Before tidak valid.',
            'before.min' => 'Minimal 1 file Before wajib diunggah.',
            'before.max' => 'Maksimal 25 file Before dapat diunggah.',
            'before.*.file' => 'File Before tidak valid.',
            'before.*.mimes' => 'File Before harus berupa JPG, JPEG, PNG, MP4, MOV, atau WEBM.',
            'before.*.max' => 'Setiap file Before maksimal 5 MB.',
            'after.array' => 'Data After tidak valid.',
            'after.min' => 'Minimal 1 file After wajib diunggah.',
            'after.max' => 'Maksimal 25 file After dapat diunggah.',
            'after.*.file' => 'File After tidak valid.',
            'after.*.mimes' => 'File After harus berupa JPG, JPEG, PNG, MP4, MOV, atau WEBM.',
            'after.*.max' => 'Setiap file After maksimal 5 MB.',
            'photo.file' => 'Foto laporan tidak valid.',
            'photo.mimes' => 'Foto laporan harus berupa JPG, JPEG, PNG, MP4, MOV, atau WEBM.',
            'photo.max' => 'Foto laporan maksimal 5 MB.',
            'photo.required_without_all' => 'Foto laporan wajib diunggah jika file Before atau After tidak tersedia.',
            'description.required' => 'Deskripsi aktivitas wajib diisi.',
            'description.max' => 'Deskripsi aktivitas maksimal 2000 karakter.',
        ];
    }
}
