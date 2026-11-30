<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactMessageRequest;
use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Throwable;

class ContactMessageController extends Controller
{
    /**
     * Maximum messages one visitor (IP address) can send per hour.
     */
    public const MAX_PER_HOUR = 5;

    /**
     * Save a contact form message and email it to the site owner.
     */
    public function store(StoreContactMessageRequest $request): RedirectResponse
    {
        $rateLimitKey = 'contact-form:'.$request->ip();

        if (RateLimiter::tooManyAttempts($rateLimitKey, self::MAX_PER_HOUR)) {
            throw ValidationException::withMessages([
                'form' => __('Too many messages sent. Please try again later or email me directly.'),
            ]);
        }

        RateLimiter::hit($rateLimitKey, 3600);

        if ($request->isLikelySpam()) {
            Log::info('Contact form submission blocked by honeypot.', ['ip' => $request->ip()]);

            return $this->thankYou();
        }

        $contactMessage = ContactMessage::create([
            ...$request->validated(),
            'ip_address' => $request->ip(),
        ]);

        try {
            Mail::to(config('portfolio.email'))->send(new ContactMessageReceived($contactMessage));
        } catch (Throwable $exception) {
            report($exception);
        }

        return $this->thankYou();
    }

    /**
     * Redirect back with a success toast. Bots get the same response, so they learn nothing.
     */
    private function thankYou(): RedirectResponse
    {
        Inertia::flash('toast', ['type' => 'success', 'message' => __("Thanks! Your message has been sent. I'll get back to you soon.")]);

        return back();
    }
}
