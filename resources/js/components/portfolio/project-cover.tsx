import { Award } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';

/**
 * Shows the project's screenshot. Without one, shows the project's strongest
 * evidence (its first award and the role played) instead of an empty frame.
 */
export default function ProjectCover({
    project,
    className,
}: {
    project: Pick<Project, 'id' | 'title' | 'image_url' | 'role' | 'awards'>;
    className?: string;
}) {
    if (project.image_url) {
        return (
            <img
                src={project.image_url}
                alt={`${project.title} screenshot`}
                className={cn(
                    'aspect-[16/10] w-full object-cover object-top',
                    className,
                )}
                loading="lazy"
            />
        );
    }

    const headlineAward = project.awards?.[0];

    return (
        <div
            className={cn(
                'flex min-h-64 w-full flex-col justify-between gap-10 bg-muted p-6 sm:p-8',
                className,
            )}
        >
            <Award className="size-8 text-muted-foreground" aria-hidden />
            <div>
                <p className="font-serif text-4xl leading-none tracking-tight text-balance sm:text-5xl">
                    {headlineAward ?? project.title}
                </p>
                {project.role && (
                    <p className="mt-4 text-sm text-muted-foreground">
                        {project.role}
                    </p>
                )}
            </div>
        </div>
    );
}
