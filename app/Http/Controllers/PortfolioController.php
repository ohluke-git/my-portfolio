<?php

namespace App\Http\Controllers;

use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    /**
     * Show the home page.
     */
    public function home(): Response
    {
        return Inertia::render('portfolio/home', [
            'featuredProjects' => Project::query()->featured()->ordered()->take(3)->get(),
            'topSkills' => Skill::query()->ordered()->take(8)->pluck('name'),
            'testimonials' => Testimonial::query()->published()->get(),
        ]);
    }

    /**
     * Show the about page.
     */
    public function about(): Response
    {
        return Inertia::render('portfolio/about', [
            'bio' => config('portfolio.bio'),
            'facts' => config('portfolio.facts'),
            'testimonials' => Testimonial::query()->published()->get(),
        ]);
    }

    /**
     * Show the skills and experience page.
     */
    public function experience(): Response
    {
        $experiences = Experience::query()->ordered()->get();

        return Inertia::render('portfolio/experience', [
            'skillGroups' => Skill::query()->ordered()->get()
                ->groupBy('category')
                ->map(fn ($skills, string $category) => [
                    'category' => $category,
                    'skills' => $skills->values(),
                ])
                ->values(),
            'work' => $experiences->where('type', 'work')->values(),
            'education' => $experiences->where('type', 'education')->values(),
        ]);
    }

    /**
     * Show the contact page.
     */
    public function contact(): Response
    {
        return Inertia::render('portfolio/contact');
    }
}
