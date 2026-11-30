import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import CallToAction from '@/components/portfolio/call-to-action';
import ProjectCard from '@/components/portfolio/project-card';
import ProjectCover from '@/components/portfolio/project-cover';
import TechTags from '@/components/portfolio/tech-tags';
import { Button } from '@/components/ui/button';
import projectRoutes from '@/routes/projects';
import type { Project } from '@/types';

type Props = {
    project: Project;
    otherProjects: Project[];
};

export default function ProjectShow({ project, otherProjects }: Props) {
    return (
        <>
            <Head title={project.title} />

            <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
                <Link
                    href={projectRoutes.index()}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="size-4" /> All projects
                </Link>

                <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                    {project.title}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    {project.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                    {project.live_url && (
                        <Button asChild>
                            <a
                                href={project.live_url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <ExternalLink /> Visit live site
                            </a>
                        </Button>
                    )}
                    {project.repo_url && (
                        <Button asChild variant="outline">
                            <a
                                href={project.repo_url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Github /> View code
                            </a>
                        </Button>
                    )}
                </div>

                <div className="mt-10 overflow-hidden rounded-2xl border shadow-sm">
                    <ProjectCover project={project} />
                </div>

                <div className="mt-10 grid gap-10 md:grid-cols-[1fr_14rem]">
                    <div className="space-y-4 leading-relaxed">
                        {(project.description ?? '')
                            .split(/\n{2,}/)
                            .filter(Boolean)
                            .map((paragraph) => (
                                <p key={paragraph} className="whitespace-pre-line">
                                    {paragraph}
                                </p>
                            ))}
                    </div>
                    {project.tech_stack && project.tech_stack.length > 0 && (
                        <aside>
                            <h2 className="mb-3 text-sm font-semibold tracking-wide text-muted-foreground uppercase">
                                Built with
                            </h2>
                            <TechTags tags={project.tech_stack} />
                        </aside>
                    )}
                </div>
            </article>

            {otherProjects.length > 0 && (
                <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6">
                    <h2 className="text-2xl font-semibold tracking-tight">
                        More projects
                    </h2>
                    <div className="mt-6 grid gap-6 sm:grid-cols-2">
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
