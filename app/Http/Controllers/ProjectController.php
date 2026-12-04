<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    /**
     * The project list now lives on the home page; send old links to its section.
     */
    public function index(): RedirectResponse
    {
        return PortfolioController::toSection('projects');
    }

    /**
     * Show a single project.
     */
    public function show(Project $project): Response
    {
        return Inertia::render('portfolio/projects/show', [
            'project' => $project,
            'otherProjects' => Project::query()
                ->whereKeyNot($project->getKey())
                ->ordered()
                ->take(2)
                ->get(),
        ]);
    }
}
