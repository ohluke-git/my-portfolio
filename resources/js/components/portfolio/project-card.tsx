import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import ProjectCover from '@/components/portfolio/project-cover';
import TechTags from '@/components/portfolio/tech-tags';
import projects from '@/routes/projects';
import type { Project } from '@/types';

export default function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="group relative flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="overflow-hidden">
                <ProjectCover
                    project={project}
                    className="transition duration-300 group-hover:scale-[1.03]"
                />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
                <h3 className="flex items-start justify-between gap-2 text-lg font-semibold">
                    <Link
                        href={projects.show(project.slug)}
                        prefetch
                        className="after:absolute after:inset-0"
                    >
                        {project.title}
                    </Link>
                    <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </h3>
                <p className="flex-1 text-sm text-muted-foreground">
                    {project.summary}
                </p>
                <TechTags tags={project.tech_stack} />
            </div>
        </article>
    );
}
