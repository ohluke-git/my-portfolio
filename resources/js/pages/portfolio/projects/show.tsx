import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowUpRight, Award } from 'lucide-react';
import CallToAction from '@/components/portfolio/call-to-action';
import PhotoSlideshow from '@/components/portfolio/photo-slideshow';
import ProjectCard from '@/components/portfolio/project-card';
import ProjectGallery from '@/components/portfolio/project-gallery';
import ProjectStatus from '@/components/portfolio/project-status';
import SectionHeading from '@/components/portfolio/section-heading';
import TechTags from '@/components/portfolio/tech-tags';
import { cn } from '@/lib/utils';
import { home } from '@/routes';
import type { Project } from '@/types';

type Props = {
    project: Project;
    otherProjects: Project[];
};

const externalLinkClassName =
    'inline-flex min-h-11 w-fit items-center gap-1 font-medium underline decoration-foreground/40 decoration-2 underline-offset-4';

export default function ProjectShow({ project, otherProjects }: Props) {
    const paragraphs = (project.description ?? '')
        .split(/\n{2,}/)
        .filter(Boolean);
    const hasAwards = Boolean(project.awards?.length);
    const hasDetails =
        Boolean(project.role) ||
        Boolean(project.tech_stack?.length) ||
        Boolean(project.live_url || project.repo_url);
    const hasPhotos = project.photo_urls.length > 0;

    return (
        <>
            <Head title={project.title} />

            <article>
                <header className="border-b">
                    <div className="mx-auto max-w-6xl px-5 pt-8 pb-12 sm:px-8 sm:pb-16">
                        <Link
                            href={`${home.url()}#projects`}
                            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            <ArrowLeft className="size-4" aria-hidden /> All
                            projects
                        </Link>

                        <ProjectStatus
                            status={project.status}
                            className="mt-8"
                        />

                        <h1 className="mt-8 font-serif text-6xl leading-[0.9] tracking-tight text-balance sm:text-8xl">
                            {project.title}
                        </h1>

                        <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-8">
                            <div
                                className={cn(
                                    'md:col-span-7',
                                    hasPhotos && 'md:col-span-6',
                                )}
                            >
                                <p className="text-xl text-pretty text-muted-foreground">
                                    {project.summary}
                                </p>
                                {hasAwards && (
                                    <ul
                                        aria-label="Recognition"
                                        className="mt-8 flex flex-col gap-3"
                                    >
                                        {project.awards?.map((award) => (
                                            <li
                                                key={award}
                                                className="flex items-start gap-3 text-pretty"
                                            >
                                                <Award
                                                    className="mt-0.5 size-5 shrink-0 text-muted-foreground"
                                                    aria-hidden
                                                />
                                                {award}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                                {hasPhotos && hasDetails && (
                                    <ProjectDetails
                                        project={project}
                                        className="mt-10 border-t pt-6 sm:grid-cols-2"
                                    />
                                )}
                            </div>

                            {hasPhotos ? (
                                <section
                                    aria-label={
                                        project.event_title ?? 'Event photos'
                                    }
                                    className="md:col-span-6"
                                >
                                    {project.event_title && (
                                        <h2 className="font-serif text-3xl leading-none tracking-tight text-balance sm:text-4xl">
                                            {project.event_title}
                                        </h2>
                                    )}
                                    {project.event_summary && (
                                        <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
                                            {project.event_summary}
                                        </p>
                                    )}
                                    <PhotoSlideshow
                                        photos={project.photo_urls}
                                        title={project.title}
                                        className="mt-6"
                                    />
                                </section>
                            ) : (
                                hasDetails && (
                                    <ProjectDetails
                                        project={project}
                                        className="border-t pt-6 md:col-span-4 md:col-start-9 md:border-t-0 md:border-l md:pt-0 md:pl-8"
                                    />
                                )
                            )}
                        </div>
                    </div>
                </header>

                {project.gallery_urls.length > 0 && (
                    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
                        <h2 className="sr-only">Screenshots</h2>
                        <ProjectGallery
                            images={project.gallery_urls}
                            title={project.title}
                        />
                    </div>
                )}

                {paragraphs.length > 0 && (
                    <section
                        aria-labelledby="story-heading"
                        className="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 md:grid-cols-12 md:gap-8"
                    >
                        <h2
                            id="story-heading"
                            className="border-t border-foreground pt-6 font-serif text-4xl leading-none tracking-tight md:col-span-4"
                        >
                            The project
                        </h2>
                        <div className="max-w-prose space-y-6 text-lg leading-relaxed text-pretty md:col-span-8 md:border-t md:border-foreground md:pt-6">
                            {paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </section>
                )}
            </article>

            {otherProjects.length > 0 && (
                <section className="mx-auto max-w-6xl px-5 pt-8 pb-24 sm:px-8">
                    <SectionHeading title="More projects" />
                    <div className="mt-10 grid gap-12 sm:grid-cols-2">
                        {otherProjects.map((other) => (
                            <ProjectCard key={other.id} project={other} />
                        ))}
                    </div>
                </section>
            )}

            <CallToAction />
        </>
    );
}

/**
 * The project's facts: the role played, what it was built with, and where to see it.
 */
function ProjectDetails({
    project,
    className,
}: {
    project: Project;
    className?: string;
}) {
    return (
        <dl className={cn('grid content-start gap-6 text-sm', className)}>
            {project.role && (
                <div>
                    <dt className="text-muted-foreground">My role</dt>
                    <dd className="mt-1 font-medium">{project.role}</dd>
                </div>
            )}
            {Boolean(project.tech_stack?.length) && (
                <div>
                    <dt className="text-muted-foreground">Built with</dt>
                    <dd className="mt-1">
                        <TechTags
                            tags={project.tech_stack}
                            className="text-foreground"
                        />
                    </dd>
                </div>
            )}
            {(project.live_url || project.repo_url) && (
                <div>
                    <dt className="text-muted-foreground">Links</dt>
                    <dd className="mt-1 flex flex-col">
                        {project.live_url && (
                            <a
                                href={project.live_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={externalLinkClassName}
                            >
                                Visit live site
                                <ArrowUpRight className="size-4" />
                                <span className="sr-only">
                                    (opens in a new tab)
                                </span>
                            </a>
                        )}
                        {project.repo_url && (
                            <a
                                href={project.repo_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={externalLinkClassName}
                            >
                                View source code
                                <ArrowUpRight className="size-4" />
                                <span className="sr-only">
                                    (opens in a new tab)
                                </span>
                            </a>
                        )}
                    </dd>
                </div>
            )}
        </dl>
    );
}
