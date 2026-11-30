<x-mail::message>
# New message from your portfolio

**From:** {{ $contactMessage->name }} ({{ $contactMessage->email }})
@if ($contactMessage->subject)
**Subject:** {{ $contactMessage->subject }}
@endif

<x-mail::panel>
{{ $contactMessage->message }}
</x-mail::panel>

Just hit reply to answer {{ $contactMessage->name }} directly.
</x-mail::message>
