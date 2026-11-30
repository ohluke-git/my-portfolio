import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function SectionHeading({
    eyebrow,
    title,
    description,
    className,
    children,
}: {
    eyebrow?: string;
    title: string;
    description?: string;
    className?: string;
    children?: ReactNode;
}) {
    return (
        <div
            className={cn(
                'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
                className,
            )}
        >
            <div className="max-w-2xl">
                {eyebrow && (
                    <p className="mb-2 text-sm font-semibold tracking-wide text-indigo-600 uppercase dark:text-indigo-400">
                        {eyebrow}
                    </p>
                )}
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    {title}
                </h2>
                {description && (
                    <p className="mt-3 text-muted-foreground">{description}</p>
                )}
            </div>
            {children}
        </div>
    );
}
