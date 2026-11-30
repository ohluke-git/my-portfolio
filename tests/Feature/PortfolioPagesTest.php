<?php

use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use App\Models\Testimonial;
use Inertia\Testing\AssertableInertia as Assert;

test('home page shows featured projects', function () {
    $featured = Project::factory()->featured()->create();
    Project::factory()->create();
    Testimonial::factory()->create();

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/home')
            ->has('featuredProjects', 1)
            ->where('featuredProjects.0.slug', $featured->slug)
            ->has('testimonials', 1)
            ->where('portfolio.name', config('portfolio.name'))
        );
});

test('about page renders', function () {
    $this->get(route('about'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/about')
            ->has('bio')
        );
});

test('experience page groups skills and splits work from education', function () {
    Skill::factory()->create(['category' => 'Backend']);
    Skill::factory()->create(['category' => 'Frontend']);
    Experience::factory()->create();
    Experience::factory()->education()->create();

    $this->get(route('experience'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/experience')
            ->has('skillGroups', 2)
            ->has('work', 1)
            ->has('education', 1)
        );
});

test('projects page lists every project', function () {
    Project::factory()->count(3)->create();

    $this->get(route('projects.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('portfolio/projects/index')
            ->has('projects', 3)
        );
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

test('unknown projects return 404', function () {
    $this->get('/projects/does-not-exist')->assertNotFound();
});

test('contact page renders', function () {
    $this->get(route('contact'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('portfolio/contact'));
});
