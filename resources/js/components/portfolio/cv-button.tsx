import { usePage } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * The one CV control. Viewing the CV is the site's primary goal, so every instance
 * opens the PDF in a new tab and wears the marker blue that no other control uses.
 */
export default function CvButton({
    size = 'default',
    variant = 'button',
    className,
}: {
    size?: 'default' | 'compact';
    /** "card" is the taped index card used on the Home wall. */
    variant?: 'button' | 'card';
    className?: string;
}) {
    const { portfolio } = usePage().props;

    if (!portfolio.cvUrl) {
        return null;
    }

    if (variant === 'card') {
        return (
            <a
                href={portfolio.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                    'group paper-shadow relative inline-flex shrink-0 -rotate-2 items-center gap-3 bg-white px-6 pt-5 pb-4 text-note-link transition-[rotate,translate,box-shadow] duration-200 hover:-translate-y-1 hover:rotate-0 hover:paper-shadow-lifted',
                    className,
                )}
            >
                <span
                    aria-hidden
                    className="absolute -top-2.5 left-1/2 h-5 w-14 -translate-x-1/2 rotate-3 bg-note-lead/80"
                />
                <span className="font-display text-xl font-extrabold tracking-tight">
                    View my CV
                </span>
                <span className="text-xs font-semibold text-note-ink/60">
                    PDF
                </span>
                <ArrowUpRight
                    className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                />
                <span className="sr-only">(opens in a new tab)</span>
            </a>
        );
    }

    return (
        <a
            href={portfolio.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                'group inline-flex shrink-0 items-center gap-2 rounded-md bg-signal font-semibold text-background transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-foreground active:translate-y-0',
                size === 'default' ? 'h-12 px-6 text-sm' : 'h-11 px-4 text-sm',
                className,
            )}
        >
            {size === 'default' ? 'View CV' : 'CV'}
            {size === 'default' && (
                <span className="font-normal opacity-80">PDF</span>
            )}
            <ArrowUpRight
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
            />
            <span className="sr-only">(opens in a new tab)</span>
        </a>
    );
}
