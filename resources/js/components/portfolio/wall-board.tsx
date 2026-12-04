import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * A framed whiteboard on the wall: every section of the one-page site sits on one.
 * An id makes it a jump target for the navigation bar.
 */
export default function WallBoard({
    id,
    labelledBy,
    className,
    boardClassName,
    children,
}: {
    id?: string;
    labelledBy?: string;
    className?: string;
    boardClassName?: string;
    children: ReactNode;
}) {
    return (
        <section
            id={id}
            aria-labelledby={labelledBy}
            className={cn('scroll-mt-20 px-3 sm:px-6', className)}
        >
            <div
                className={cn(
                    'relative mx-auto max-w-7xl rounded-[22px] border-[10px] border-wall-frame bg-card px-6 py-10 sm:px-10 lg:px-14 lg:py-14',
                    boardClassName,
                )}
            >
                {children}
            </div>
        </section>
    );
}
