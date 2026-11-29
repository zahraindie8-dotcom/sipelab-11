<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateLabRequest extends FormRequest
{
    /**
     * Hanya admin yang boleh mengubah lab.
     */
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() ?? false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\Rule|array|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['sometimes', 'string', 'max:255'],
            'capacity' => ['sometimes', 'integer', 'min:1', 'max:500'],
            'location' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string', 'max:1000'],
        ];
    }

    public function messages(): array
    {
        if ($this->getPreferredLanguage(['en', 'id']) === 'en') {
            return [
                'name.string' => 'Laboratory name must be text.',
                'capacity.integer' => 'Capacity must be a whole number.',
                'capacity.min' => 'Capacity must be at least 1.',
                'capacity.max' => 'Capacity may not exceed 500.',
                'description.string' => 'Description must be text.',
                'description.max' => 'Description may not exceed 1,000 characters.',
                'location.string' => 'Location must be text.',
                'location.max' => 'Location may not exceed 255 characters.',
            ];
        }

        return [
            'name.string' => 'Nama lab harus berupa teks.',
            'capacity.integer' => 'Kapasitas harus berupa angka.',
            'capacity.min' => 'Kapasitas minimal 1.',
            'capacity.max' => 'Kapasitas maksimal 500.',
            'description.string' => 'Deskripsi harus berupa teks.',
            'description.max' => 'Deskripsi maksimal 1000 karakter.',
            'location.string' => 'Lokasi harus berupa teks.',
            'location.max' => 'Lokasi maksimal 255 karakter.',
        ];
    }
}
