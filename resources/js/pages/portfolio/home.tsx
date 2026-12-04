import { Head, usePage } from '@inertiajs/react';
import { ArrowDown } from 'lucide-react';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import AboutSection from '@/components/portfolio/about-section';
import ContactSection from '@/components/portfolio/contact-section';
import CvButton from '@/components/portfolio/cv-button';
import ExperienceSection from '@/components/portfolio/experience-section';
import ProjectRow from '@/components/portfolio/project-row';
import SectionHeading from '@/components/portfolio/section-heading';
import StackSlab from '@/components/portfolio/stack-slab';
import StickyNote from '@/components/portfolio/sticky-note';
import type { NoteTone } from '@/components/portfolio/sticky-note';
import TestimonialList from '@/components/portfolio/testimonial-list';
import WallBoard from '@/components/portfolio/wall-board';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import type {
    Experience as ExperienceEntry,
    PhotoAlbum,
    Pillar,
    ProofFigure,
    Project,
    Recognition,
    SkillGroup,
    StackItem,
    Testimonial,
} from '@/types';

type Props = {
    heroPhotoUrl: string | null;
    proofLedger: ProofFigure[];
    stack: StackItem[];
    pillars: Pillar[];
    projects: Project[];
    skillGroups: SkillGroup[];
    work: ExperienceEntry[];
    leadership: ExperienceEntry[];
    education: ExperienceEntry[];
    training: ExperienceEntry[];
    bio: string[];
    facts: Record<string, string>;
    recognition: Recognition[];
    photoAlbums: PhotoAlbum[];
    testimonials: Testimonial[];
};

/** Each pillar keeps one note colour everywhere it appears. */
const pillarTones: NoteTone[] = ['build', 'manage', 'lead'];
const noteTilts = [-3, 2, -1.5];
const cardTilts = [-1.2, 0.8, -0.6, 1.1];
/** Map pins match their pillar's note colour, a shade deeper. */
const pinClassName: Record<NoteTone, string> = {
    build: 'bg-[oklch(0.75_0.15_85)]',
    manage: 'bg-[oklch(0.65_0.16_30)]',
    lead: 'bg-[oklch(0.68_0.12_168)]',
};

export default function Home({
    heroPhotoUrl,
    proofLedger,
    stack,
    pillars,
    projects,
    skillGroups,
    work,
    leadership,
    education,
    training,
    bio,
    facts,
    recognition,
    photoAlbums,
    testimonials,
}: Props) {
    const { portfolio } = usePage().props;
    const getInitials = useInitials();
    const [activeStackName, setActiveStackName] = useState<string | null>(null);

    const activeStack =
        stack.find((item) => item.name === activeStackName) ?? null;
    const highlightedSlugs = new Set(
        activeStack?.usedIn.map((use) => use.slug).filter(Boolean) ?? [],
    );
    const isProofLit = (pillar: Pillar, text: string): boolean =>
        activeStack?.pillar === pillar.title &&
        activeStack.proof !== null &&
        text.startsWith(activeStack.proof);

    return (
        <>
            <Head title={`${portfolio.name} · ${portfolio.role}`} />

            {/* The wall: a framed whiteboard with the presenter in front of it */}
            <section className="px-3 pt-4 sm:px-6 md:pt-8">
                <div className="relative mx-auto max-w-7xl rounded-[22px] border-[10px] border-wall-frame bg-card">
                    <div className="grid gap-10 px-6 pt-10 sm:px-10 md:grid-cols-12 md:gap-x-8 md:gap-y-4 lg:px-14 lg:pt-14">
                        {/* Title, role and the primary action */}
                        <div className="order-1 flex flex-col pb-2 md:col-span-7 md:row-start-1 lg:col-span-6 lg:pb-14">
                            <h1 className="font-display text-[clamp(3.5rem,8vw,6rem)] leading-[0.88] font-extrabold tracking-[-0.035em] text-balance">
                                {portfolio.name}
                            </h1>
                            <svg
                                aria-hidden
                                viewBox="0 0 420 22"
                                preserveAspectRatio="none"
                                className="mt-3 h-4 w-[min(30rem,85%)] overflow-visible text-signal"
                            >
                                <path
                                    d="M3 15 C 90 6, 190 4, 280 9 S 390 14, 417 6"
                                    pathLength={1}
                                    style={
                                        { '--path-length': 1 } as CSSProperties
                                    }
                                    className="animate-marker-draw"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="7"
                                    strokeLinecap="round"
                                />
                            </svg>

                            <p className="mt-7 max-w-xl font-display text-2xl leading-snug font-bold tracking-tight text-pretty sm:text-3xl">
                                I build the software, and I lead the team that
                                ships it.
                            </p>
                            <p className="mt-4 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
                                {portfolio.intro}
                            </p>

                            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                                <CvButton variant="card" />
                                <a
                                    href="#projects"
                                    className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-foreground/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-foreground"
                                >
                                    See projects
                                    <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
                                </a>
                            </div>

                            {portfolio.availableForWork && (
                                <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                                    <span
                                        aria-hidden
                                        className="size-2 animate-pulse rounded-full bg-signal motion-reduce:animate-none"
                                    />
                                    Available for new opportunities
                                </p>
                            )}

                            {pillars.length > 0 && (
                                <nav
                                    aria-label="What I do"
                                    className="relative mt-12 grid grid-cols-3 gap-3 sm:gap-5"
                                >
                                    {/* One marker line: from the notes, into the stack */}
                                    <svg
                                        aria-hidden
                                        viewBox="0 0 48 224"
                                        className="pointer-events-none absolute -top-56 -right-9 hidden h-56 w-12 overflow-visible text-signal lg:block"
                                    >
                                        <path
                                            d="M6 220 C 4 160, 10 96, 24 56 S 38 22, 44 18 M33 12 L45 17 L37 28"
                                            style={
                                                {
                                                    '--path-length': 260,
                                                } as CSSProperties
                                            }
                                            className="animate-marker-draw [animation-delay:1.1s]"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    {pillars.map((pillar, index) => (
                                        <a
                                            key={pillar.title}
                                            href={`#${pillar.title.toLowerCase()}`}
                                            className="block transition-[translate] duration-200 hover:-translate-y-1.5"
                                        >
                                            <StickyNote
                                                tone={pillarTones[index % 3]}
                                                tilt={noteTilts[index % 3]}
                                                delay={150 + index * 150}
                                                isLit={
                                                    activeStack?.pillar ===
                                                    pillar.title
                                                }
                                                className="flex aspect-square flex-col justify-between p-3 sm:p-4"
                                            >
                                                <span className="font-display text-xl leading-none font-extrabold tracking-tight sm:text-3xl">
                                                    {pillar.title}
                                                </span>
                                                <span className="text-xs leading-snug font-medium sm:text-sm">
                                                    {pillar.role}
                                                </span>
                                            </StickyNote>
                                        </a>
                                    ))}
                                </nav>
                            )}
                        </div>

                        {/* The presenter, standing in front of the board's right edge */}
                        <div className="order-2 self-end md:col-span-5 md:col-start-8 md:row-start-1 lg:pointer-events-none lg:absolute lg:right-0 lg:bottom-0 lg:z-10 lg:w-[20rem] lg:translate-x-8 lg:translate-y-[10px] xl:w-[26rem]">
                            {heroPhotoUrl ? (
                                <img
                                    src={heroPhotoUrl}
                                    alt={`Portrait of ${portfolio.name}`}
                                    className="mx-auto block w-full max-w-72 md:max-w-sm lg:max-w-none"
                                />
                            ) : (
                                <div
                                    aria-hidden
                                    className="mx-auto flex aspect-[4/5] w-full max-w-72 items-center justify-center font-display text-7xl font-extrabold"
                                >
                                    {getInitials(portfolio.name)}
                                </div>
                            )}
                        </div>

                        {/* The sticker slab */}
                        {stack.length > 0 && (
                            <StackSlab
                                stack={stack}
                                activeName={activeStackName}
                                onSelect={setActiveStackName}
                                readoutClassName="lg:absolute lg:top-14 lg:right-14 lg:mt-0 lg:w-72 lg:rotate-2"
                                className="order-3 pb-10 md:col-span-12 md:row-start-2 lg:col-span-4 lg:col-start-7 lg:row-start-1 lg:pr-8 lg:pb-14 xl:col-span-3"
                            />
                        )}
                    </div>
                </div>
            </section>

            {/* Proof, pinned to the wall as dated index cards */}
            {proofLedger.length > 0 && (
                <section className="mx-auto max-w-7xl px-3 pt-12 sm:px-6">
                    <h2 className="sr-only">Proof in numbers</h2>
                    <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {proofLedger.map((item, index) => (
                            <div
                                key={item.figure + item.source}
                                style={
                                    {
                                        '--tilt': `${cardTilts[index % cardTilts.length]}deg`,
                                        animationDelay: `${900 + index * 120}ms`,
                                    } as CSSProperties
                                }
                                className="animate-note-land paper-shadow relative flex flex-col rounded-sm bg-white px-5 pt-7 pb-5 text-note-ink"
                            >
                                <span
                                    aria-hidden
                                    className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2 bg-note-build/70"
                                />
                                <dt className="font-display text-6xl leading-none font-extrabold tracking-tight tabular-nums">
                                    {item.figure}
                                </dt>
                                <dd className="mt-4 leading-relaxed text-pretty">
                                    {item.text}
                                </dd>
                                <dd className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-dashed border-note-ink/25 pt-3 text-sm text-note-ink/75">
                                    <span>{item.source}</span>
                                    {item.date && (
                                        <span className="font-mono text-xs tracking-wide">
                                            {item.date}
                                        </span>
                                    )}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </section>
            )}

            {/* Build / Manage / Lead: one note colour per role, proof as cards beneath */}
            {pillars.length > 0 && (
                <section
                    aria-labelledby="pillars-heading"
                    className="mx-auto max-w-7xl px-3 pt-24 sm:px-6"
                >
                    <h2 id="pillars-heading" className="sr-only">
                        What I do
                    </h2>
                    <div className="grid gap-12 md:grid-cols-3 md:gap-8">
                        {pillars.map((pillar, index) => (
                            <div
                                key={pillar.title}
                                id={pillar.title.toLowerCase()}
                                className="scroll-mt-24"
                            >
                                <StickyNote
                                    tone={pillarTones[index % 3]}
                                    tilt={noteTilts[index % 3] / 2}
                                    isLit={activeStack?.pillar === pillar.title}
                                    className="w-fit min-w-48 px-6 py-5"
                                >
                                    <h3 className="font-display text-5xl leading-none font-extrabold tracking-tight">
                                        {pillar.title}
                                    </h3>
                                    <p className="mt-2 text-sm font-medium">
                                        {pillar.role}
                                    </p>
                                </StickyNote>
                                <ul className="mt-8 flex flex-col gap-5">
                                    {pillar.proof.map((item, proofIndex) => (
                                        <li
                                            key={item.text}
                                            data-lit={
                                                isProofLit(pillar, item.text) ||
                                                undefined
                                            }
                                            style={
                                                {
                                                    rotate: `${cardTilts[(index + proofIndex) % cardTilts.length] / 2}deg`,
                                                } as CSSProperties
                                            }
                                            className="paper-shadow relative bg-white px-5 pt-5 pb-4 text-note-ink outline-[3px] outline-offset-4 outline-transparent transition-[outline-color] duration-300 data-lit:outline-signal"
                                        >
                                            <span
                                                aria-hidden
                                                className={cn(
                                                    'absolute -top-1.5 left-5 size-3.5 rounded-full shadow-[0_2px_2px_oklch(0.2_0.05_262/0.35)] ring-2 ring-white',
                                                    pinClassName[
                                                        pillarTones[index % 3]
                                                    ],
                                                )}
                                            />
                                            <p className="leading-relaxed text-pretty">
                                                {item.text}
                                            </p>
                                            <p className="mt-2 text-sm text-note-ink/70">
                                                {item.source}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            <WallBoard
                id="projects"
                labelledBy="projects-heading"
                className="pt-24 md:pt-28"
                boardClassName="pb-4 lg:pb-6"
            >
                <SectionHeading id="projects-heading" title="Projects" />
                <div className="mt-6">
                    {projects.length > 0 ? (
                        projects.map((project) => (
                            <ProjectRow
                                key={project.id}
                                project={project}
                                isHighlighted={highlightedSlugs.has(
                                    project.slug,
                                )}
                            />
                        ))
                    ) : (
                        <p className="py-16 text-muted-foreground">
                            No projects yet. Check back soon.
                        </p>
                    )}
                </div>
            </WallBoard>

            <ExperienceSection
                skillGroups={skillGroups}
                work={work}
                leadership={leadership}
                education={education}
                training={training}
            />

            <AboutSection
                bio={bio}
                facts={facts}
                recognition={recognition}
                photoAlbums={photoAlbums}
            />

            {/* Testimonials */}
            {testimonials.length > 0 && (
                <WallBoard className="pt-24" labelledBy="testimonials-heading">
                    <SectionHeading
                        id="testimonials-heading"
                        title="What people say"
                    />
                    <div className="mt-12">
                        <TestimonialList testimonials={testimonials} />
                    </div>
                </WallBoard>
            )}

            <ContactSection />
        </>
    );
}
