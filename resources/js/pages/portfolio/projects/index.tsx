import { Head } from '@inertiajs/react';
import PageHeader from '@/components/portfolio/page-header';
import ProjectCard from '@/components/portfolio/project-card';
import type { Project } from '@/types';

export default function ProjectsIndex({ projects }: { projects: Project[] }) {
    return (
        <>
            <Head title="Projects" />

            <PageHeader
                eyebrow="Projects"
                title="Things I've built"
                description="A selection of personal and professional work. Click a project to read the story behind it."
            />

            <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                {projects.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                ) : (
                    <p className="text-muted-foreground">
                        No projects yet. Check back soon!
                    </p>
                )}
            </section>
        </>
    );
}
