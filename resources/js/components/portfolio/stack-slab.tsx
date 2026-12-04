import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';
import projects from '@/routes/projects';
import type { StackItem } from '@/types';

const tilts = [-6, 4, -3, 7, -5, 2, -8, 5, -2, 6, -4];

/** Die-cut sticker sizes: the core stack reads first. */
const sizeClassName: Record<StackItem['size'], string> = {
    lg: 'h-12 gap-2 px-4 text-sm',
    md: 'h-10 gap-1.5 px-3 text-xs',
    sm: 'h-9 gap-1.5 px-2.5 text-[11px]',
};

const logoClassName: Record<StackItem['size'], string> = {
    lg: 'size-5',
    md: 'size-4',
    sm: 'size-3.5',
};

/**
 * The tech stack as laptop stickers: die-cut, brand-coloured, stuck on at an angle and
 * overlapping a little. Selecting one shows its role and where it was really used, and
 * tells the page which notes, proof lines and projects to light up.
 */
export default function StackSlab({
    stack,
    activeName,
    onSelect,
    readoutClassName,
    className,
}: {
    stack: StackItem[];
    activeName: string | null;
    onSelect: (name: string | null) => void;
    /** Places the readout card, e.g. pinned to the board's corner on wide screens. */
    readoutClassName?: string;
    className?: string;
}) {
    const active = stack.find((item) => item.name === activeName) ?? null;

    return (
        <div className={className}>
            <h2 className="font-display text-xl font-bold tracking-tight">
                The stack
            </h2>
            <ul
                className="mt-5 flex flex-wrap items-center gap-x-1 gap-y-2.5"
                aria-label="Technologies I use"
            >
                {stack.map((item, index) => {
                    const isActive = item.name === activeName;

                    return (
                        <li key={item.name} className="relative">
                            <button
                                type="button"
                                aria-pressed={isActive}
                                onClick={() =>
                                    onSelect(isActive ? null : item.name)
                                }
                                style={
                                    {
                                        '--tilt': `${tilts[index % tilts.length]}deg`,
                                        animationDelay: `${600 + index * 35}ms`,
                                        backgroundColor: item.color,
                                        color: item.ink,
                                    } as CSSProperties
                                }
                                className={cn(
                                    'animate-note-land paper-shadow relative flex items-center border-[3px] border-white font-bold tracking-tight transition-[translate,scale,box-shadow] duration-200 hover:z-10 hover:-translate-y-1 hover:paper-shadow-lifted active:scale-95',
                                    index % 3 === 1
                                        ? 'rounded-xl'
                                        : 'rounded-full',
                                    sizeClassName[item.size],
                                    isActive &&
                                        'z-10 -translate-y-1.5 scale-105 outline-2 outline-offset-4 outline-signal paper-shadow-lifted',
                                )}
                            >
                                <span
                                    aria-hidden
                                    className={cn(
                                        'shrink-0',
                                        logoClassName[item.size],
                                    )}
                                    style={{
                                        backgroundColor: item.ink,
                                        maskImage: `url(${item.logoUrl})`,
                                        WebkitMaskImage: `url(${item.logoUrl})`,
                                        maskSize: 'contain',
                                        WebkitMaskSize: 'contain',
                                        maskRepeat: 'no-repeat',
                                        WebkitMaskRepeat: 'no-repeat',
                                        maskPosition: 'center',
                                        WebkitMaskPosition: 'center',
                                    }}
                                />
                                <span className="whitespace-nowrap">
                                    {item.name}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ul>

            <div
                aria-live="polite"
                className={cn(
                    'paper-shadow relative mt-7 min-h-24 -rotate-1 bg-white px-4 pt-5 pb-4 text-sm text-note-ink',
                    readoutClassName,
                )}
            >
                <span
                    aria-hidden
                    className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-3 bg-note-build/70"
                />
                {active ? (
                    <>
                        <p className="font-semibold">
                            {active.name}
                            <span className="font-normal text-note-ink/70">
                                {' '}
                                · {active.role}
                            </span>
                        </p>
                        {active.usedIn.length > 0 ? (
                            <ul className="mt-1 flex flex-col">
                                {active.usedIn.map((use) => (
                                    <li key={use.label}>
                                        {use.slug ? (
                                            <Link
                                                href={projects.show(use.slug)}
                                                className="inline-flex min-h-11 items-center gap-1 font-medium text-note-link underline decoration-2 underline-offset-4"
                                            >
                                                Used in {use.label}
                                                <ArrowRight
                                                    className="size-4"
                                                    aria-hidden
                                                />
                                            </Link>
                                        ) : (
                                            <span className="inline-flex min-h-11 items-center">
                                                Used in {use.label}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="mt-2 text-note-ink/75">
                                Part of my toolkit, listed on my CV.
                            </p>
                        )}
                    </>
                ) : (
                    <p className="text-note-ink/75">
                        Tap a sticker to see where I used it.
                    </p>
                )}
            </div>
        </div>
    );
}
