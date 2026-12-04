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

    'role' => 'Developer, project manager & student leader',

    'tagline' => 'BS Information Technology student, project manager and hackathon winner building practical web platforms.',

    'location' => 'Mandaue City, Cebu',

    // Shows an "Available for work" badge on the home page.
    'available_for_work' => true,

    // Contact form messages are emailed here. Also shown on the Contact page.
    'email' => env('PORTFOLIO_EMAIL', 'cyrusclient02@gmail.com'),

    // Short intro used on the home page.
    'intro' => '4th year BS Information Technology student at Mandaue City College. '
        .'Project Manager of the Capstone/Research of the Year 2026 and 1st Placer at the Core Cebu Hackathon 2026.',

    // Longer bio for the About page. Each item is one paragraph.
    'bio' => [
        "I'm a 4th year BS Information Technology student at Mandaue City College and Project Manager of "
            .'MCC Campus Mart, an integrated marketplace and online donation system that won Capstone/Research '
            .'of the Year 2026 from the School of Technology IT Department and Best Abstract Paper at the '
            .'3rd MCC Multidisciplinary Research Congress.',
        'I bring hands-on experience in full-stack web development, systems analysis and software testing. '
            .'I have built PHP-based platforms with role-based access, integrated payments (GCash, bank transfer) '
            .'and P2P trading, produced use case diagrams and functional design documents, and written structured '
            .'test plans covering 70+ test cases across 14 modules.',
        'Beyond code, I enjoy turning ideas into products. I create pitch decks, cost estimates and value '
            .'propositions for original product concepts, including HUBDROP, which took 1st place at the '
            .'Core Cebu Hackathon 2026. I also serve in student government as a Senator of the MCC Supreme Student Council.',
    ],

    // The three things you do, each backed by proof. Shown on the Home page.
    'pillars' => [
        [
            'title' => 'Build',
            'role' => 'As a developer',
            'proof' => [
                ['text' => 'MCC Campus Mart: a marketplace and donation system with role-based access, GCash and bank-transfer payments, and P2P trading.', 'source' => 'Capstone, Mandaue City College'],
                ['text' => 'Structured test plans covering 70+ test cases across 14 modules.', 'source' => 'Quality assurance & testing'],
                ['text' => 'Use case diagrams, functional design documents, wireframes and comparative system analysis.', 'source' => 'Systems analysis & UI/UX'],
            ],
        ],
        [
            'title' => 'Manage',
            'role' => 'As a project manager',
            'proof' => [
                ['text' => 'Led MCC Campus Mart using a work breakdown structure, Gantt charts and task-dependency planning.', 'source' => 'Capstone/Research of the Year 2026'],
                ['text' => 'Pitch deck, cost estimates and value proposition for HUBDROP.', 'source' => '1st Placer, Core Cebu Hackathon 2026'],
                ['text' => 'Best Abstract Paper and 1st Placer, Podium Presentation.', 'source' => '3rd MCC Multidisciplinary Research Congress'],
            ],
        ],
        [
            'title' => 'Lead',
            'role' => 'As a student leader',
            'proof' => [
                ['text' => 'Senator and Chair of the Committee on Gender & Development.', 'source' => 'MCC Supreme Student Council, 2026–2027'],
                ['text' => 'Coordinated insurance onboarding records for 2,185 students with Cebuana Lhuillier Insurance.', 'source' => 'Chief Executive Secretary, 2024–2026'],
                ['text' => 'Workshops in technopreneurship, design thinking, leadership and communications.', 'source' => 'CORE Talent Accelerator, PhilDev & Wells Fargo'],
            ],
        ],
    ],

    // The evidence ledger under the Home hero: a figure, what it counts, where it comes from and when.
    'proof_ledger' => [
        ['figure' => '6', 'text' => 'awards for MCC Campus Mart, from Capstone & Research Project of the Year to Best Abstract Paper.', 'source' => 'Capstone, Mandaue City College', 'date' => 'Nov 2026'],
        ['figure' => '5', 'text' => 'days to take HUBDROP from a shared problem to a prize-winning pitch.', 'source' => 'Panagtagbo: InnovFest 2026', 'date' => 'Jun 2026'],
        ['figure' => '2,185', 'text' => 'students\' insurance records coordinated with Cebuana Lhuillier Insurance.', 'source' => 'Chief Executive Secretary, MCC-SSC', 'date' => '2024 – 2026'],
        ['figure' => '70+', 'text' => 'test cases across 14 modules in structured test plans.', 'source' => 'Quality assurance & testing', 'date' => null],
    ],

    // The tech stack shown as laptop stickers on the Home page. Logos are Simple Icons (CC0)
    // in public/images/stack. "color" is the sticker's fill, "ink" its logo and lettering.
    // "used_in" lists only real use (a slug links to that project); "pillar" is the
    // Build / Manage / Lead note it lights, and "proof" the start of the proof line it lights.
    'stack' => [
        ['name' => 'PHP', 'logo' => 'images/stack/php.svg', 'color' => '#777BB4', 'ink' => '#FFFFFF', 'size' => 'lg', 'role' => 'Back end', 'used_in' => [['label' => 'MCC Campus Mart', 'slug' => 'mcc-campus-mart']], 'pillar' => 'Build', 'proof' => 'MCC Campus Mart:'],
        ['name' => 'Laravel', 'logo' => 'images/stack/laravel.svg', 'color' => '#FF2D20', 'ink' => '#FFFFFF', 'size' => 'lg', 'role' => 'Back end', 'used_in' => [['label' => 'This portfolio', 'slug' => null]], 'pillar' => 'Build', 'proof' => null],
        ['name' => 'React', 'logo' => 'images/stack/react.svg', 'color' => '#20232A', 'ink' => '#61DAFB', 'size' => 'lg', 'role' => 'Front end', 'used_in' => [['label' => 'This portfolio', 'slug' => null]], 'pillar' => 'Build', 'proof' => null],
        ['name' => 'MySQL', 'logo' => 'images/stack/mysql.svg', 'color' => '#00618A', 'ink' => '#FFFFFF', 'size' => 'md', 'role' => 'Database', 'used_in' => [['label' => 'MCC Campus Mart', 'slug' => 'mcc-campus-mart']], 'pillar' => 'Build', 'proof' => 'MCC Campus Mart:'],
        ['name' => 'JavaScript', 'logo' => 'images/stack/javascript.svg', 'color' => '#F7DF1E', 'ink' => '#1E1E1E', 'size' => 'md', 'role' => 'Front end', 'used_in' => [['label' => 'MCC Campus Mart', 'slug' => 'mcc-campus-mart']], 'pillar' => 'Build', 'proof' => 'MCC Campus Mart:'],
        ['name' => 'Inertia', 'logo' => 'images/stack/inertia.svg', 'color' => '#9553E9', 'ink' => '#FFFFFF', 'size' => 'md', 'role' => 'Front end', 'used_in' => [['label' => 'This portfolio', 'slug' => null]], 'pillar' => 'Build', 'proof' => null],
        ['name' => 'HTML5', 'logo' => 'images/stack/html5.svg', 'color' => '#E34F26', 'ink' => '#FFFFFF', 'size' => 'sm', 'role' => 'Front end', 'used_in' => [['label' => 'MCC Campus Mart', 'slug' => 'mcc-campus-mart']], 'pillar' => 'Build', 'proof' => 'MCC Campus Mart:'],
        ['name' => 'CSS', 'logo' => 'images/stack/css3.svg', 'color' => '#1572B6', 'ink' => '#FFFFFF', 'size' => 'sm', 'role' => 'Front end', 'used_in' => [['label' => 'MCC Campus Mart', 'slug' => 'mcc-campus-mart']], 'pillar' => 'Build', 'proof' => 'MCC Campus Mart:'],
        ['name' => 'Figma', 'logo' => 'images/stack/figma.svg', 'color' => '#1E1E1E', 'ink' => '#F24E1E', 'size' => 'md', 'role' => 'UI/UX & prototyping', 'used_in' => [], 'pillar' => null, 'proof' => null],
        ['name' => 'Canva', 'logo' => 'images/stack/canva.svg', 'color' => '#00C4CC', 'ink' => '#FFFFFF', 'size' => 'sm', 'role' => 'Design', 'used_in' => [], 'pillar' => null, 'proof' => null],
        ['name' => 'Illustrator', 'logo' => 'images/stack/adobeillustrator.svg', 'color' => '#330000', 'ink' => '#FF9A00', 'size' => 'sm', 'role' => 'Design', 'used_in' => [], 'pillar' => null, 'proof' => null],
        ['name' => 'Git', 'logo' => 'images/stack/git.svg', 'color' => '#F05032', 'ink' => '#FFFFFF', 'size' => 'sm', 'role' => 'Developer tools', 'used_in' => [], 'pillar' => null, 'proof' => null],
        ['name' => 'GitHub', 'logo' => 'images/stack/github.svg', 'color' => '#24292F', 'ink' => '#FFFFFF', 'size' => 'md', 'role' => 'Developer tools', 'used_in' => [], 'pillar' => null, 'proof' => null],
        ['name' => 'VS Code', 'logo' => 'images/stack/vscode.svg', 'color' => '#007ACC', 'ink' => '#FFFFFF', 'size' => 'sm', 'role' => 'Developer tools', 'used_in' => [], 'pillar' => null, 'proof' => null],
        ['name' => 'Claude Code', 'logo' => 'images/stack/claude.svg', 'color' => '#D97757', 'ink' => '#FFFFFF', 'size' => 'md', 'role' => 'Developer tools', 'used_in' => [['label' => 'This portfolio', 'slug' => null]], 'pillar' => 'Build', 'proof' => null],
    ],

    // Awards, newest first. Shown on the About page.
    'recognition' => [
        ['title' => 'Capstone/Research of the Year', 'issuer' => 'MCC School of Technology IT Department', 'date' => 'Nov 2026'],
        ['title' => '1st Placer, Core Cebu Hackathon', 'issuer' => 'HUBDROP · University of the Philippines Cebu', 'date' => 'Jun 2026'],
        ['title' => 'Best Abstract Paper', 'issuer' => '3rd MCC Multidisciplinary Research Congress', 'date' => '2026'],
        ['title' => '1st Placer, Podium Presentation', 'issuer' => '3rd MCC Multidisciplinary Research Congress', 'date' => '2026'],
    ],

    // Photo albums shown on the About page, in order. Paths are inside public/.
    'photo_albums' => [
        [
            'title' => '3rd MCC Multidisciplinary Research Congress',
            'description' => 'Presenting MCC Campus Mart, which won Best Abstract Paper and 1st Placer, Podium Presentation (Student Category).',
            'photos' => [
                ['path' => 'images/about/congress-awarding.webp', 'caption' => 'Receiving the certificate of recognition from the judges'],
                ['path' => 'images/projects/campusmart/photos/podium-presentation.webp', 'caption' => 'Podium presentation, student category'],
                ['path' => 'images/projects/campusmart/photos/certificates.webp', 'caption' => 'Certificates of recognition and medals from the congress'],
                ['path' => 'images/about/congress-ssc-delegation.webp', 'caption' => 'With the MCC Supreme Student Council delegation'],
            ],
        ],
        [
            'title' => 'MCC Supreme Student Council',
            'description' => 'Senator and Chair of the Committee on Gender and Development, and earlier Chief Executive Secretary of the Council.',
            'photos' => [
                ['path' => 'images/about/ssc-senator.webp', 'caption' => 'Senator, Committee on Gender and Development'],
                ['path' => 'images/about/ssc-monthly-meeting.webp', 'caption' => 'Leading the SSC monthly meeting'],
                ['path' => 'images/about/ssc-student-assembly.webp', 'caption' => 'Addressing the student body'],
                ['path' => 'images/about/ssc-free-breakfast.webp', 'caption' => 'Free breakfast drive with fellow council members'],
                ['path' => 'images/about/ssc-free-breakfast-table.webp', 'caption' => 'Setting up the free breakfast drive'],
                ['path' => 'images/about/ssc-panaygon-host.webp', 'caption' => 'Hosting Panaygon 2026, the Christmas jingle competition'],
                ['path' => 'images/about/ssc-scream-judge.webp', 'caption' => 'Official judge, SCREAM Halloween Costume Competition'],
                ['path' => 'images/about/ssc-scream-judges-panel.webp', 'caption' => 'On the judges\' panel at SCREAM'],
                ['path' => 'images/about/ssc-scream-awarding.webp', 'caption' => 'Handing out special awards at SCREAM'],
            ],
        ],
    ],

    // Quick facts shown on the About page (label => value).
    'facts' => [
        'Studying' => 'BS Information Technology, 4th year',
        'School' => 'Mandaue City College',
        'Student council' => 'Senator, MCC-SSC',
        'Based in' => 'Mandaue City, Cebu',
    ],

    // Put your CV at public/files/cv.pdf (or change this path). Set to null to hide the button.
    'cv_path' => 'files/cv.pdf',

    // Put your photo at public/images/avatar.jpg and set 'images/avatar.jpg' here.
    // Leave null to show your initials instead.
    'avatar' => 'images/avatar.jpg',

    // The photo beside your name on the Home page. Leave null to use the avatar above.
    'hero_photo' => 'images/portrait-hero-cutout.webp',

    // Set a URL to show the link, or null to hide it.
    'socials' => [
        'github' => 'https://github.com/ohluke-git',
        'linkedin' => 'https://www.linkedin.com/in/cyrus-client-remolano-34266a170/',
        'x' => null,
    ],

];
