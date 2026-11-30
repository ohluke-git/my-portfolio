<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreContactMessageRequest extends FormRequest
{
    /**
     * Name of the hidden "honeypot" field. People never see it, but spam bots fill it in.
     */
    public const HONEYPOT_FIELD = 'website';

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'string', 'email', 'max:150'],
            'subject' => ['nullable', 'string', 'max:150'],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
        ];
    }

    /**
     * Determine if the hidden honeypot field was filled in.
     */
    public function isLikelySpam(): bool
    {
        return $this->filled(self::HONEYPOT_FIELD);
    }
}
