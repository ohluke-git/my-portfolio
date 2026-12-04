import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import ProjectCover from '@/components/portfolio/project-cover';
import ProjectStatus from '@/components/portfolio/project-status';
import TechTags from '@/components/portfolio/tech-tags';
import projects from '@/routes/projects';
import type { Project } from '@/types';

/**
 * A full-width project entry: what it is, the role played and the recognition
 * it earned on the left; a large screenshot (or award card) on the right.
 */
export default function ProjectRow({
    project,
    headingLevel = 'h3',
    isHighlighted = false,
}: {
    project: Project;
    headingLevel?: 'h2' | 'h3';
    isHighlighted?: boolean;
}) {
    const Heading = headingLevel;

    return (
        <article
            data-highlighted={isHighlighted || undefined}
            className="group grid gap-8 rounded-lg border-t py-10 outline-2 outline-offset-[12px] outline-transparent transition-[outline-color] duration-300 first:border-t-0 data-highlighted:outline-signal md:grid-cols-12 md:py-14"
        >
            <div className="flex flex-col md:col-span-5">
                <ProjectStatus status={project.status} className="mb-5" />
                <Heading className="font-serif text-4xl leading-none tracking-tight text-balance">
                    <Link
                        href={projects.show(project.slug)}
                        prefetch
                        className="decoration-2 underline-offset-4 transition-colors hover:underline"
                    >
                        {project.title}
                    </Link>
                </Heading>
                <p className="mt-5 max-w-md text-lg text-pretty text-muted-foreground">
                    {project.summary}
                </p>

                <dl className="mt-6 grid gap-4 text-sm">
                    {project.role && (
                        <div>
                            <dt className="text-muted-foreground">My role</dt>
                            <dd className="mt-0.5 font-medium">
                                {project.role}
                            </dd>
                        </div>
                    )}
                    {project.awards && project.awards.length > 0 && (
                        <div>
                            <dt className="sr-only">Recognition</dt>
                            {project.awards.map((award) => (
                                <dd
                                    key={award}
                                    className="flex items-start gap-2 py-0.5"
                                >
                                    <Award
                                        className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                                        aria-hidden
                                    />
                                    {award}
                                </dd>
                            ))}
                        </div>
                    )}
                </dl>

                <TechTags tags={project.tech_stack} className="mt-6" />

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm md:mt-auto md:pt-8">
                    <Link
                        href={projects.show(project.slug)}
                        className="inline-flex min-h-11 items-center gap-2 font-medium underline decoration-foreground/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-foreground"
                    >
                        Read the case study
                        <ArrowRight className="size-4" aria-hidden />
                    </Link>
                    {project.live_url && (
                        <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
                        >
                            Live site
                            <ArrowUpRight className="size-4" aria-hidden />
                            <span className="sr-only">
                                (opens in a new tab)
                            </span>
                        </a>
                    )}
                </div>
            </div>

            <Link
                href={projects.show(project.slug)}
                tabIndex={-1}
                aria-hidden
                className="block self-start overflow-hidden border md:col-span-7"
            >
                <ProjectCover
                    project={project}
                    className="transition duration-500 group-hover:scale-[1.02]"
                />
            </Link>
        </article>
    );
}
