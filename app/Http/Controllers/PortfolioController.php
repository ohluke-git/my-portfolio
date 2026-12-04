<?php

namespace App\Http\Controllers;

use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use App\Models\Testimonial;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    /**
     * Show the one-page portfolio: the wall, projects, experience, about and contact.
     */
    public function home(): Response
    {
        $heroPhoto = config('portfolio.hero_photo') ?? config('portfolio.avatar');
        $experiences = Experience::query()->ordered()->get();

        return Inertia::render('portfolio/home', [
            'heroPhotoUrl' => $heroPhoto ? asset($heroPhoto) : null,
            'proofLedger' => config('portfolio.proof_ledger', []),
            'stack' => array_map(fn (array $item): array => [
                'name' => $item['name'],
                'logoUrl' => asset($item['logo']),
                'color' => $item['color'],
                'ink' => $item['ink'] ?? '#FFFFFF',
                'size' => $item['size'] ?? 'md',
                'role' => $item['role'],
                'usedIn' => $item['used_in'] ?? [],
                'pillar' => $item['pillar'] ?? null,
                'proof' => $item['proof'] ?? null,
            ], config('portfolio.stack', [])),
            'pillars' => config('portfolio.pillars', []),
            'projects' => Project::query()->ordered()->get(),
            'skillGroups' => Skill::query()->ordered()->get()
                ->groupBy('category')
                ->map(fn ($skills, string $category) => [
                    'category' => $category,
                    'skills' => $skills->values(),
                ])
                ->values(),
            'work' => $experiences->where('type', 'work')->values(),
            'leadership' => $experiences->where('type', 'leadership')->values(),
            'education' => $experiences->where('type', 'education')->values(),
            'training' => $experiences->where('type', 'training')->values(),
            'bio' => config('portfolio.bio'),
            'facts' => config('portfolio.facts'),
            'recognition' => config('portfolio.recognition', []),
            'photoAlbums' => $this->photoAlbums(),
            'testimonials' => Testimonial::query()->published()->get(),
        ]);
    }

    /**
     * The About page now lives on the home page; send old links to its section.
     */
    public function about(): RedirectResponse
    {
        return $this->toSection('about');
    }

    /**
     * The Experience page now lives on the home page; send old links to its section.
     */
    public function experience(): RedirectResponse
    {
        return $this->toSection('experience');
    }

    /**
     * The Contact page now lives on the home page; send old links to its section.
     */
    public function contact(): RedirectResponse
    {
        return $this->toSection('contact');
    }

    /**
     * Redirect to a section of the one-page home, e.g. /#about.
     */
    public static function toSection(string $section): RedirectResponse
    {
        return redirect()->to(route('home').'#'.$section);
    }

    /**
     * Get the photo albums for the About section, with each photo's path turned into a public URL.
     *
     * @return list<array{title: string, description: string|null, photos: list<array{url: string, caption: string|null}>}>
     */
    private function photoAlbums(): array
    {
        return array_map(fn (array $album): array => [
            'title' => $album['title'],
            'description' => $album['description'] ?? null,
            'photos' => array_map(fn (array $photo): array => [
                'url' => Str::startsWith($photo['path'], ['http://', 'https://']) ? $photo['path'] : asset($photo['path']),
                'caption' => $photo['caption'] ?? null,
            ], $album['photos'] ?? []),
        ], config('portfolio.photo_albums', []));
    }
}
