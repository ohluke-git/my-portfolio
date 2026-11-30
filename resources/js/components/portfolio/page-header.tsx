import type { ReactNode } from 'react';

export default function PageHeader({
    eyebrow,
    title,
    description,
    children,
}: {
    eyebrow: string;
    title: string;
    description?: string;
    children?: ReactNode;
}) {
    return (
        <section className="relative overflow-hidden border-b border-border/60">
            <div
                aria-hidden
                className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/20"
            />
            <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
                <p className="mb-3 text-sm font-semibold tracking-wide text-indigo-600 uppercase dark:text-indigo-400">
                    {eyebrow}
                </p>
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
                    {title}
                </h1>
                {description && (
                    <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                        {description}
                    </p>
                )}
                {children}
            </div>
        </section>
    );
}
