import { cn } from '@/lib/utils';

/**
 * Where a project stands, such as "Concept · In development". A stage the project has
 * moved past can be kept visible by wrapping it in ~~tildes~~: it renders struck through,
 * the way a revised note stays on the wall. Shown only when a project has a status.
 */
export default function ProjectStatus({
    status,
    className,
}: {
    status: string | null;
    className?: string;
}) {
    if (!status) {
        return null;
    }

    const parts = status.split(/(~~[^~]+~~)/).filter(Boolean);

    return (
        <p
            className={cn(
                'paper-shadow flex w-fit -rotate-1 items-center gap-2 rounded-sm bg-note-lead px-3 py-1.5 text-xs font-semibold text-note-ink',
                className,
            )}
        >
            <span
                className="size-1.5 shrink-0 rounded-full bg-note-ink"
                aria-hidden
            />
            {parts.map((part) =>
                part.startsWith('~~') ? (
                    <s
                        key={part}
                        className="font-normal text-note-ink/60 decoration-note-ink/60"
                    >
                        <span className="sr-only">Previously: </span>
                        {part.slice(2, -2)}
                    </s>
                ) : (
                    <span key={part}>{part.trim()}</span>
                ),
            )}
        </p>
    );
}
