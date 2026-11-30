import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import CallToAction from '@/components/portfolio/call-to-action';
import ProjectCard from '@/components/portfolio/project-card';
import SectionHeading from '@/components/portfolio/section-heading';
import SocialLinks from '@/components/portfolio/social-links';
import TestimonialList from '@/components/portfolio/testimonial-list';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useInitials } from '@/hooks/use-initials';
import { about, contact } from '@/routes';
import projects from '@/routes/projects';
import type { Project, Testimonial } from '@/types';

type Props = {
    featuredProjects: Project[];
    topSkills: string[];
    testimonials: Testimonial[];
};

export default function Home({
    featuredProjects,
    topSkills,
    testimonials,
}: Props) {
    const { portfolio } = usePage().props;
    const getInitials = useInitials();

    return (
        <>
            <Head title={`${portfolio.name} · ${portfolio.role}`} />

            {/* Hero */}
            <section className="relative overflow-hidden">
                <div
                    aria-hidden
                    className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-purple-500/15 to-pink-500/20 blur-3xl"
                />
                <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1fr_auto] md:py-28">
                    <div>
                        {portfolio.availableForWork && (
                            <p className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 text-sm text-muted-foreground">
                                <span className="relative flex size-2">
                                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                                </span>
                                Available for new opportunities
                            </p>
                        )}

                        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                            Hi, I&apos;m {portfolio.name}.{' '}
                            <span className="bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent dark:from-indigo-400 dark:to-pink-400">
                                {portfolio.role}
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground">
                            {portfolio.tagline}
                        </p>

                        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                            <MapPin className="size-4" aria-hidden />
                            {portfolio.location}
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Button asChild size="lg">
                                <Link href={projects.index()}>
                                    View my work
                                    <ArrowRight />
                                </Link>
                            </Button>
                            <Button asChild size="lg" variant="outline">
                                <Link href={contact()}>Contact me</Link>
                            </Button>
                            {portfolio.cvUrl && (
                                <Button asChild size="lg" variant="ghost">
                                    <a href={portfolio.cvUrl} download>
                                        <Download />
                                        Download CV
                                    </a>
                                </Button>
                            )}
                        </div>

                        <SocialLinks className="mt-8 -ml-2" />
                    </div>

                    <Avatar className="mx-auto size-48 rounded-3xl border-4 border-background shadow-xl ring-1 ring-border md:size-64">
                        {portfolio.avatarUrl && (
                            <AvatarImage
                                src={portfolio.avatarUrl}
                                alt={portfolio.name}
                                className="object-cover"
                            />
                        )}
                        <AvatarFallback className="rounded-3xl bg-gradient-to-br from-indigo-500 to-pink-500 text-5xl font-semibold text-white md:text-6xl">
                            {getInitials(portfolio.name)}
                        </AvatarFallback>
                    </Avatar>
                </div>
            </section>

            {/* Intro + skills */}
            <section className="border-y border-border/60 bg-muted/40">
                <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2">
                    <div>
                        <h2 className="text-2xl font-semibold tracking-tight">
                            A little about me
                        </h2>
                        <p className="mt-4 text-muted-foreground">
                            {portfolio.intro}
                        </p>
                        <Button asChild variant="link" className="mt-2 px-0">
                            <Link href={about()}>
                                More about me <ArrowRight />
                            </Link>
                        </Button>
                    </div>
                    {topSkills.length > 0 && (
                        <div>
                            <h2 className="text-2xl font-semibold tracking-tight">
                                What I work with
                            </h2>
                            <ul className="mt-4 flex flex-wrap gap-2">
                                {topSkills.map((skill) => (
                                    <li
                                        key={skill}
                                        className="rounded-full border bg-background px-3.5 py-1.5 text-sm font-medium"
                                    >
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </section>

            {/* Featured projects */}
            {featuredProjects.length > 0 && (
                <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
                    <SectionHeading
                        eyebrow="Selected work"
                        title="Featured projects"
                        description="A few things I've built recently."
                    >
                        <Button asChild variant="outline">
                            <Link href={projects.index()}>
                                All projects <ArrowRight />
                            </Link>
                        </Button>
                    </SectionHeading>
                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {featuredProjects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </section>
            )}

            {/* Testimonials */}
            {testimonials.length > 0 && (
                <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
                    <SectionHeading
                        eyebrow="Kind words"
                        title="What people say"
                    />
                    <div className="mt-10">
                        <TestimonialList testimonials={testimonials} />
                    </div>
                </section>
            )}

            <CallToAction />
        </>
    );
}
