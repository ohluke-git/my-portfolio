import { Head, usePage } from '@inertiajs/react';
import { Briefcase, Download, GraduationCap } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import CallToAction from '@/components/portfolio/call-to-action';
import PageHeader from '@/components/portfolio/page-header';
import SectionHeading from '@/components/portfolio/section-heading';
import { Button } from '@/components/ui/button';
import type { Experience as ExperienceEntry, SkillGroup } from '@/types';

type Props = {
    skillGroups: SkillGroup[];
    work: ExperienceEntry[];
    education: ExperienceEntry[];
};

function Timeline({
    title,
    icon: Icon,
    entries,
}: {
    title: string;
    icon: LucideIcon;
    entries: ExperienceEntry[];
}) {
    if (entries.length === 0) {
        return null;
    }

    return (
        <div>
            <h3 className="flex items-center gap-2 text-xl font-semibold">
                <Icon className="size-5 text-indigo-500" aria-hidden />
                {title}
            </h3>
            <ol className="mt-6 space-y-8 border-l border-border pl-6">
                {entries.map((entry) => (
                    <li key={entry.id} className="relative">
                        <span
                            aria-hidden
                            className="absolute top-1.5 -left-[1.95rem] size-3 rounded-full border-2 border-background bg-indigo-500 ring-1 ring-indigo-500/40"
                        />
                        <p className="text-sm text-muted-foreground">
                            {entry.period}
                        </p>
                        <p className="mt-1 font-semibold">{entry.title}</p>
                        <p className="text-sm text-muted-foreground">
                            {entry.organization}
                            {entry.location && ` · ${entry.location}`}
                        </p>
                        {entry.description && (
                            <p className="mt-2 text-sm leading-relaxed whitespace-pre-line">
                                {entry.description}
                            </p>
                        )}
                    </li>
                ))}
            </ol>
        </div>
    );
}

export default function Experience({ skillGroups, work, education }: Props) {
    const { portfolio } = usePage().props;

    return (
        <>
            <Head title="Skills & Experience" />

            <PageHeader
                eyebrow="Skills & experience"
                title="What I know and where I've used it"
                description="The tools I reach for, and the places I've worked and studied."
            >
                {portfolio.cvUrl && (
                    <Button asChild className="mt-8">
                        <a href={portfolio.cvUrl} download>
                            <Download /> Download full CV
                        </a>
                    </Button>
                )}
            </PageHeader>

            {skillGroups.length > 0 && (
                <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                    <SectionHeading title="Skills" />
                    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {skillGroups.map((group) => (
                            <div
                                key={group.category}
                                className="rounded-xl border bg-card p-6 shadow-sm"
                            >
                                <h3 className="font-semibold">
                                    {group.category}
                                </h3>
                                <ul className="mt-5 space-y-4">
                                    {group.skills.map((skill) => (
                                        <li key={skill.id}>
                                            <div className="mb-1.5 flex justify-between text-sm">
                                                <span>{skill.name}</span>
                                                <span className="text-muted-foreground">
                                                    {skill.level}%
                                                </span>
                                            </div>
                                            <div
                                                className="h-2 overflow-hidden rounded-full bg-muted"
                                                role="progressbar"
                                                aria-label={skill.name}
                                                aria-valuenow={skill.level}
                                                aria-valuemin={0}
                                                aria-valuemax={100}
                                            >
                                                <div
                                                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-pink-500"
                                                    style={{
                                                        width: `${skill.level}%`,
                                                    }}
                                                />
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <section className="border-t border-border/60 bg-muted/40">
                <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-2">
                    <Timeline title="Experience" icon={Briefcase} entries={work} />
                    <Timeline
                        title="Education"
                        icon={GraduationCap}
                        entries={education}
                    />
                </div>
            </section>

            <div className="pt-20">
                <CallToAction />
            </div>
        </>
    );
}
