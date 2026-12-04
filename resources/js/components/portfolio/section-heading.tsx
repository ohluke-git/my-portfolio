import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * A section opener: an ink rule and a serif heading that carries its own weight.
 */
export default function SectionHeading({
    id,
    title,
    description,
    className,
    children,
}: {
    id?: string;
    title: string;
    description?: string;
    className?: string;
    children?: ReactNode;
}) {
    return (
        <header
            className={cn(
                'flex flex-col gap-4 border-t border-foreground pt-6 sm:flex-row sm:items-end sm:justify-between',
                className,
            )}
        >
            <div className="max-w-2xl">
                <h2
                    id={id}
                    className="font-serif text-4xl leading-none tracking-tight text-balance sm:text-5xl"
                >
                    {title}
                </h2>
                {description && (
                    <p className="mt-4 text-pretty text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>
            {children}
        </header>
    );
}
