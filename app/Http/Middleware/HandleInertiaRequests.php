<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $user,
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'currentTeam' => fn () => $user?->currentTeam ? $user->toUserTeam($user->currentTeam) : null,
            'teams' => fn () => $user?->toUserTeams(includeCurrent: true) ?? [],
            'portfolio' => fn () => $this->portfolioProfile(),
        ];
    }

    /**
     * The personal details from config/portfolio.php that every portfolio page needs.
     *
     * @return array<string, mixed>
     */
    protected function portfolioProfile(): array
    {
        $cvPath = config('portfolio.cv_path');
        $avatar = config('portfolio.avatar');

        return [
            'name' => config('portfolio.name'),
            'role' => config('portfolio.role'),
            'tagline' => config('portfolio.tagline'),
            'intro' => config('portfolio.intro'),
            'location' => config('portfolio.location'),
            'email' => config('portfolio.email'),
            'availableForWork' => (bool) config('portfolio.available_for_work'),
            'avatarUrl' => $avatar ? asset($avatar) : null,
            'cvUrl' => $cvPath && file_exists(public_path($cvPath)) ? asset($cvPath) : null,
            'socials' => array_filter(config('portfolio.socials', [])),
        ];
    }
}
