import SectionHeading from '@/components/portfolio/section-heading';
import WallBoard from '@/components/portfolio/wall-board';
import type { Experience as ExperienceEntry, SkillGroup } from '@/types';

/**
 * Skills, student government, education and trainings, on one board. The timeline
 * entries are pinned paper cards; dates are the only mono text.
 */
export default function ExperienceSection({
    skillGroups,
    work,
    leadership,
    education,
    training,
}: {
    skillGroups: SkillGroup[];
    work: ExperienceEntry[];
    leadership: ExperienceEntry[];
    education: ExperienceEntry[];
    training: ExperienceEntry[];
}) {
    const timelines = [
        { title: 'Work experience', entries: work },
        { title: 'Student government', entries: leadership },
        { title: 'Education', entries: education },
        { title: 'Trainings & seminars', entries: training },
    ].filter((timeline) => timeline.entries.length > 0);

    return (
        <WallBoard
            id="experience"
            labelledBy="experience-heading"
            className="pt-24 md:pt-28"
        >
            <SectionHeading
                id="experience-heading"
                title="Skills & experience"
                description="The tools I use, the roles I've held, and where I've studied and trained. The full detail is in my CV."
            />

            {skillGroups.length > 0 && (
                <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
                    {skillGroups.map((group) => (
                        <div key={group.category}>
                            <dt className="text-sm text-muted-foreground">
                                {group.category}
                            </dt>
                            <dd className="mt-2">
                                <ul className="flex flex-wrap gap-2">
                                    {group.skills.map((skill) => (
                                        <li
                                            key={skill.id}
                                            className="rounded-full border-2 border-foreground/80 px-3 py-1 text-sm font-semibold"
                                        >
                                            {skill.name}
                                        </li>
                                    ))}
                                </ul>
                            </dd>
                        </div>
                    ))}
                </dl>
            )}

            <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:gap-x-12">
                {timelines.map((timeline) => (
                    <div key={timeline.title}>
                        <h3 className="font-serif text-3xl leading-none tracking-tight">
                            {timeline.title}
                        </h3>
                        <ol className="mt-6 flex flex-col gap-5">
                            {timeline.entries.map((entry, index) => (
                                <li
                                    key={entry.id}
                                    style={{
                                        rotate: `${index % 2 === 0 ? -0.4 : 0.5}deg`,
                                    }}
                                    className="paper-shadow bg-white px-5 py-4 text-note-ink"
                                >
                                    <p className="font-mono text-xs tracking-wide text-note-ink/70">
                                        {entry.period}
                                    </p>
                                    <p className="mt-1.5 text-lg leading-snug font-semibold text-balance">
                                        {entry.title}
                                    </p>
                                    <p className="mt-1 text-sm text-note-ink/75">
                                        {entry.organization}
                                        {entry.location &&
                                            ` · ${entry.location}`}
                                    </p>
                                    {entry.description && (
                                        <p className="mt-3 text-sm leading-relaxed text-pretty whitespace-pre-line text-note-ink/85">
                                            {entry.description}
                                        </p>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </div>
                ))}
            </div>
        </WallBoard>
    );
}
