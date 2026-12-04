import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import ProjectCover from '@/components/portfolio/project-cover';
import ProjectStatus from '@/components/portfolio/project-status';
import projects from '@/routes/projects';
import type { Project } from '@/types';

/**
 * A compact project teaser, used for "more projects" lists.
 */
export default function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="group relative flex flex-col gap-5">
            <div className="overflow-hidden border">
                <ProjectCover
                    project={project}
                    className="transition duration-500 group-hover:scale-[1.02]"
                />
            </div>
            <div className="flex flex-col gap-3">
                <ProjectStatus status={project.status} />
                <h3 className="font-serif text-3xl leading-none tracking-tight">
                    {project.title}
                </h3>
                <p className="text-pretty text-muted-foreground">
                    {project.summary}
                </p>
                <Link
                    href={projects.show(project.slug)}
                    prefetch
                    className="inline-flex w-fit items-center gap-2 text-sm font-medium underline decoration-foreground/40 decoration-2 underline-offset-[6px] after:absolute after:inset-0"
                >
                    Read the case study
                    <ArrowRight className="size-4" aria-hidden />
                </Link>
            </div>
        </article>
    );
}
