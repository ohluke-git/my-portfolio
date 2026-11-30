<?php

namespace Database\Seeders;

use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/**
 * Placeholder portfolio content (EDIT ME).
 *
 * Replace these projects, skills, jobs and testimonials with your own,
 * then run: php artisan migrate:fresh --seed
 */
class PortfolioSeeder extends Seeder
{
    /**
     * Seed the portfolio content.
     */
    public function run(): void
    {
        $projects = [
            [
                'title' => 'E-commerce Platform',
                'summary' => 'A headless storefront with real-time inventory and Stripe checkout.',
                'description' => "Describe the problem, your role, and the outcome.\n\nMention the trickiest technical challenge you solved and the measurable impact (e.g. \"cut page load time by 40%\").",
                'tech_stack' => ['Laravel', 'React', 'Tailwind CSS', 'Stripe'],
                'live_url' => 'https://example.com',
                'repo_url' => 'https://github.com/your-username/project-one',
                'is_featured' => true,
            ],
            [
                'title' => 'Team Task Manager',
                'summary' => 'Kanban-style project management app with live collaboration.',
                'description' => "Describe the problem, your role, and the outcome.\n\nWhat would you do differently next time?",
                'tech_stack' => ['Laravel', 'Inertia', 'Reverb', 'MySQL'],
                'live_url' => null,
                'repo_url' => 'https://github.com/your-username/project-two',
                'is_featured' => true,
            ],
            [
                'title' => 'Analytics Dashboard',
                'summary' => 'Interactive charts and reports for a SaaS product\'s key metrics.',
                'description' => 'Describe the problem, your role, and the outcome.',
                'tech_stack' => ['React', 'TypeScript', 'Recharts'],
                'live_url' => 'https://example.com',
                'repo_url' => null,
                'is_featured' => true,
            ],
            [
                'title' => 'Open Source Package',
                'summary' => 'A small Laravel package that simplifies a common task.',
                'description' => 'Describe what the package does and how many people use it.',
                'tech_stack' => ['PHP', 'Pest', 'GitHub Actions'],
                'live_url' => null,
                'repo_url' => 'https://github.com/your-username/package',
                'is_featured' => false,
            ],
        ];

        foreach ($projects as $index => $project) {
            Project::create($project + [
                'slug' => Str::slug($project['title']),
                'sort_order' => $index,
            ]);
        }

        $skills = [
            'Backend' => ['PHP' => 90, 'Laravel' => 90, 'MySQL' => 80, 'REST APIs' => 85],
            'Frontend' => ['React' => 85, 'TypeScript' => 80, 'Tailwind CSS' => 85, 'Inertia' => 80],
            'Tools' => ['Git' => 85, 'Docker' => 65, 'CI/CD' => 70, 'Linux' => 70],
        ];

        $order = 0;
        foreach ($skills as $category => $items) {
            foreach ($items as $name => $level) {
                Skill::create([
                    'name' => $name,
                    'category' => $category,
                    'level' => $level,
                    'sort_order' => $order++,
                ]);
            }
        }

        $experiences = [
            ['type' => 'work', 'title' => 'Senior Developer', 'organization' => 'Company Name', 'location' => 'Remote',
                'started_at' => '2023-01-01', 'ended_at' => null,
                'description' => 'Key responsibilities and achievements. Lead with impact: what changed because of your work?'],
            ['type' => 'work', 'title' => 'Web Developer', 'organization' => 'Previous Company', 'location' => 'City, Country',
                'started_at' => '2020-06-01', 'ended_at' => '2022-12-31',
                'description' => 'Key responsibilities and achievements.'],
            ['type' => 'education', 'title' => 'B.Sc. Computer Science', 'organization' => 'University Name', 'location' => 'City, Country',
                'started_at' => '2016-09-01', 'ended_at' => '2020-05-31',
                'description' => 'Relevant coursework, thesis or honours.'],
        ];

        foreach ($experiences as $experience) {
            Experience::create($experience);
        }

        $testimonials = [
            ['author_name' => 'Jane Doe', 'author_role' => 'Engineering Manager', 'company' => 'Company Name',
                'quote' => 'A placeholder testimonial. Ask a former manager or client for a sentence or two about working with you.'],
            ['author_name' => 'John Smith', 'author_role' => 'Founder', 'company' => 'Startup Inc.',
                'quote' => 'Another placeholder. Specific praise ("delivered the MVP two weeks early") is more convincing than general praise.'],
        ];

        foreach ($testimonials as $index => $testimonial) {
            Testimonial::create($testimonial + ['sort_order' => $index]);
        }
    }
}
