<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    /**
     * Show all projects.
     */
    public function index(): Response
    {
        return Inertia::render('portfolio/projects/index', [
            'projects' => Project::query()->ordered()->get(),
        ]);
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
