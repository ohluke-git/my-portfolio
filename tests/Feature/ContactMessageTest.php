<?php

use App\Http\Controllers\ContactMessageController;
use App\Mail\ContactMessageReceived;
use App\Models\ContactMessage;
use Illuminate\Support\Facades\Mail;

/**
 * @return array<string, string>
 */
function validContactMessage(): array
{
    return [
        'name' => 'Ada Lovelace',
        'email' => 'ada@example.com',
        'subject' => 'Hello',
        'message' => 'I would love to work with you.',
    ];
}

test('a message is saved and emailed to the site owner', function () {
    Mail::fake();

    $this->from(route('contact'))
        ->post(route('contact.store'), validContactMessage())
        ->assertRedirect(route('contact'))
        ->assertSessionHasNoErrors();

    $this->assertDatabaseHas(ContactMessage::class, ['email' => 'ada@example.com']);

    Mail::assertSent(ContactMessageReceived::class, fn (ContactMessageReceived $mail) => $mail->hasTo(config('portfolio.email'))
        && $mail->hasReplyTo('ada@example.com'));
});

test('invalid messages are rejected', function () {
    Mail::fake();

    $this->post(route('contact.store'), ['email' => 'not-an-email'])
        ->assertSessionHasErrors(['name', 'email', 'message']);

    $this->assertDatabaseCount(ContactMessage::class, 0);
    Mail::assertNothingSent();
});

test('the honeypot silently blocks bots', function () {
    Mail::fake();

    $this->post(route('contact.store'), [...validContactMessage(), 'website' => 'https://spam.test'])
        ->assertRedirect()
        ->assertSessionHasNoErrors();

    $this->assertDatabaseCount(ContactMessage::class, 0);
    Mail::assertNothingSent();
});

test('visitors are rate limited', function () {
    Mail::fake();

    for ($attempt = 0; $attempt < ContactMessageController::MAX_PER_HOUR; $attempt++) {
        $this->post(route('contact.store'), validContactMessage())->assertSessionHasNoErrors();
    }

    $this->post(route('contact.store'), validContactMessage())
        ->assertSessionHasErrors('form');

    $this->assertDatabaseCount(ContactMessage::class, ContactMessageController::MAX_PER_HOUR);
});
