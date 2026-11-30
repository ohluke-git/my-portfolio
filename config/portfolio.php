<?php

/*
|--------------------------------------------------------------------------
| Your personal details  (EDIT ME)
|--------------------------------------------------------------------------
|
| Everything in this file is placeholder text. Replace it with your own
| details and save: the site updates on the next page refresh.
|
| Projects, skills, experience and testimonials live in the database.
| Edit them in database/seeders/PortfolioSeeder.php, then run:
|     php artisan migrate:fresh --seed
|
*/

return [

    'name' => env('PORTFOLIO_NAME', 'Cyrus Client B. Remolano'),

    'role' => 'Full-Stack Developer',

    'tagline' => 'I build fast, accessible web applications that help businesses grow.',

    'location' => 'City, Country',

    // Shows an "Available for work" badge on the home page.
    'available_for_work' => true,

    // Contact form messages are emailed here. Also shown on the Contact page.
    'email' => env('PORTFOLIO_EMAIL', 'hello@example.com'),

    // Short intro used on the home page.
    'intro' => "I'm a developer with a passion for clean code and thoughtful design. "
        .'I enjoy turning complex problems into simple, beautiful interfaces.',

    // Longer bio for the About page. Each item is one paragraph.
    'bio' => [
        "Hi! I'm a software developer with several years of experience building web applications "
            .'with Laravel, React and TypeScript. Replace this paragraph with your own story.',
        'I care about writing maintainable code, shipping features that matter, and collaborating '
            .'closely with designers and stakeholders. Say what drives you here.',
        'Outside of work, I enjoy hobby one, hobby two and hobby three. Add a personal touch here.',
    ],

    // Quick facts shown on the About page (label => value).
    'facts' => [
        'Years of experience' => '5+',
        'Projects shipped' => '30+',
        'Based in' => 'City, Country',
    ],

    // Put your CV at public/files/cv.pdf (or change this path). Set to null to hide the button.
    'cv_path' => 'files/cv.pdf',

    // Put your photo at public/images/avatar.jpg and set 'images/avatar.jpg' here.
    // Leave null to show your initials instead.
    'avatar' => 'images/avatar.jpg',

    // Set a URL to show the link, or null to hide it.
    'socials' => [
        'github' => 'https://github.com/your-username',
        'linkedin' => 'https://www.linkedin.com/in/your-username',
        'x' => null,
    ],

];
