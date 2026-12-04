import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type NoteTone = 'build' | 'manage' | 'lead';

const toneClassName: Record<NoteTone, string> = {
    build: 'bg-note-build',
    manage: 'bg-note-manage',
    lead: 'bg-note-lead',
};

/**
 * A sticky note on the wall. Its colour is its role layer (build, manage, lead); it lands
 * with a slight turn and settles at its tilt.
 */
export default function StickyNote({
    tone,
    tilt = 0,
    delay = 0,
    isLit = false,
    className,
    children,
}: {
    tone: NoteTone;
    tilt?: number;
    delay?: number;
    /** Lit when the selected stack sticker belongs to this note's role. */
    isLit?: boolean;
    className?: string;
    children: ReactNode;
}) {
    return (
        <div
            data-lit={isLit || undefined}
            style={
                {
                    '--tilt': `${tilt}deg`,
                    animationDelay: `${delay}ms`,
                } as CSSProperties
            }
            className={cn(
                'animate-note-land paper-shadow text-note-ink outline-[3px] outline-offset-4 outline-transparent transition-[outline-color,scale] duration-300 data-lit:scale-[1.04] data-lit:outline-signal',
                toneClassName[tone],
                className,
            )}
        >
            {children}
        </div>
    );
}
