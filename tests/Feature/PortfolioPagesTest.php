<?php

use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use App\Models\Testimonial;
use Inertia\Testing\AssertableInertia as Assert;

test('home page shows every project and the wall content', function () {
    Project::factory()->count(3)->create();
    Testimonial::factory()->create();

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/home')
            ->has('projects', 3)
            ->has('testimonials', 1)
            ->has('pillars', count(config('portfolio.pillars')))
            ->where('proofLedger', config('portfolio.proof_ledger'))
            ->has('stack', count(config('portfolio.stack')))
            ->where('stack.0.logoUrl', asset(config('portfolio.stack.0.logo')))
            ->where('stack.0.usedIn', config('portfolio.stack.0.used_in'))
            ->where('portfolio.name', config('portfolio.name'))
        );
});

test('home page shows the hero photo', function () {
    config(['portfolio.hero_photo' => 'images/hero.webp', 'portfolio.avatar' => 'images/avatar.jpg']);

    $this->get(route('home'))
        ->assertInertia(fn (Assert $page) => $page->where('heroPhotoUrl', asset('images/hero.webp')));
});

test('home page falls back to the avatar when no hero photo is set', function () {
    config(['portfolio.hero_photo' => null, 'portfolio.avatar' => 'images/avatar.jpg']);

    $this->get(route('home'))
        ->assertInertia(fn (Assert $page) => $page->where('heroPhotoUrl', asset('images/avatar.jpg')));
});

test('home page includes the about section', function () {
    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/home')
            ->has('bio')
            ->has('facts')
            ->has('recognition', count(config('portfolio.recognition')))
        );
});

test('home page lists photo albums with public photo urls', function () {
    config(['portfolio.photo_albums' => [
        [
            'title' => 'Student council',
            'photos' => [
                ['path' => 'images/about/meeting.webp', 'caption' => 'Monthly meeting'],
                ['path' => 'https://cdn.example.com/drive.webp'],
            ],
        ],
    ]]);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('photoAlbums', 1)
            ->where('photoAlbums.0.title', 'Student council')
            ->where('photoAlbums.0.description', null)
            ->where('photoAlbums.0.photos', [
                ['url' => asset('images/about/meeting.webp'), 'caption' => 'Monthly meeting'],
                ['url' => 'https://cdn.example.com/drive.webp', 'caption' => null],
            ])
        );
});

test('home page groups skills and splits experience entries by type', function () {
    Skill::factory()->create(['category' => 'Backend']);
    Skill::factory()->create(['category' => 'Frontend']);
    Experience::factory()->create();
    Experience::factory()->leadership()->count(2)->create();
    Experience::factory()->education()->create();
    Experience::factory()->training()->count(3)->create();

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/home')
            ->has('skillGroups', 2)
            ->has('work', 1)
            ->has('leadership', 2)
            ->has('education', 1)
            ->has('training', 3)
        );
});

test('experience period collapses to one month when it starts and ends in the same month', function () {
    $sameMonth = Experience::factory()->training()->create(['started_at' => '2026-03-05', 'ended_at' => '2026-03-12']);
    $range = Experience::factory()->create(['started_at' => '2024-10-01', 'ended_at' => '2026-01-31']);
    $ongoing = Experience::factory()->create(['started_at' => '2023-09-01', 'ended_at' => null]);

    expect($sameMonth->period)->toBe('Mar 2026')
        ->and($range->period)->toBe('Oct 2024 – Jan 2026')
        ->and($ongoing->period)->toBe('Sep 2023 – Present');
});

test('a project can be viewed by its slug', function () {
    $project = Project::factory()->create(['title' => 'My Great App', 'slug' => 'my-great-app']);

    $this->get(route('projects.show', $project))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/projects/show')
            ->where('project.title', 'My Great App')
        );

    expect(route('projects.show', $project))->toEndWith('/projects/my-great-app');
});

test('a project page lists its gallery screenshots in order with public urls', function () {
    $project = Project::factory()->create([
        'gallery' => [
            ['path' => 'images/projects/demo/01.webp', 'caption' => 'Landing page'],
            ['path' => 'https://cdn.example.com/02.webp'],
        ],
    ]);

    $this->get(route('projects.show', $project))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('project.gallery_urls', 2)
            ->where('project.gallery_urls.0', ['url' => asset('images/projects/demo/01.webp'), 'caption' => 'Landing page'])
            ->where('project.gallery_urls.1', ['url' => 'https://cdn.example.com/02.webp', 'caption' => null])
        );
});

test('a project without a gallery has no screenshots', function () {
    $project = Project::factory()->create(['gallery' => null]);

    $this->get(route('projects.show', $project))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->has('project.gallery_urls', 0));
});

test('a project page lists its event photos in order with public urls', function () {
    $project = Project::factory()->create([
        'photos' => [
            ['path' => 'images/projects/demo/photos/pitch.webp', 'caption' => 'Pitching to the panel'],
            ['path' => 'https://cdn.example.com/stage.webp'],
        ],
    ]);

    $this->get(route('projects.show', $project))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->has('project.photo_urls', 2)
            ->where('project.photo_urls.0', ['url' => asset('images/projects/demo/photos/pitch.webp'), 'caption' => 'Pitching to the panel'])
            ->where('project.photo_urls.1', ['url' => 'https://cdn.example.com/stage.webp', 'caption' => null])
        );
});

test('a project without event photos has none', function () {
    $project = Project::factory()->create(['photos' => null]);

    $this->get(route('projects.show', $project))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->has('project.photo_urls', 0));
});

test('a project page shows the role played and the awards earned', function () {
    $project = Project::factory()->create([
        'role' => 'Project Manager',
        'awards' => ['Capstone/Research of the Year'],
    ]);

    $this->get(route('projects.show', $project))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('project.role', 'Project Manager')
            ->where('project.awards', ['Capstone/Research of the Year'])
        );
});

test('a project page shows its status and the story of the event behind it', function () {
    $project = Project::factory()->create([
        'status' => 'Concept · In development',
        'event_title' => 'Five days at the hackathon',
        'event_summary' => 'We interviewed users, met mentors and pitched to the judges.',
    ]);

    $this->get(route('projects.show', $project))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('project.status', 'Concept · In development')
            ->where('project.event_title', 'Five days at the hackathon')
            ->where('project.event_summary', 'We interviewed users, met mentors and pitched to the judges.')
        );
});

test('the home page shows the status of a project', function () {
    Project::factory()->featured()->create(['status' => 'Concept · In development']);

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('projects.0.status', 'Concept · In development')
        );
});

test('unknown projects return 404', function () {
    $this->get('/projects/does-not-exist')->assertNotFound();
});

test('the old page addresses redirect to their section of the home page', function (string $route, string $section) {
    $this->get(route($route))->assertRedirect(route('home').'#'.$section);
})->with([
    'about' => ['about', 'about'],
    'experience' => ['experience', 'experience'],
    'projects' => ['projects.index', 'projects'],
    'contact' => ['contact', 'contact'],
]);
