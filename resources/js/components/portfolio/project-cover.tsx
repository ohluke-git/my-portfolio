import { cn } from '@/lib/utils';
import type { Project } from '@/types';

const gradients = [
    'from-indigo-500 via-purple-500 to-pink-500',
    'from-sky-500 via-cyan-500 to-emerald-500',
    'from-amber-500 via-orange-500 to-rose-500',
    'from-emerald-500 via-teal-500 to-sky-500',
];

/**
 * Shows the project's image, or a colourful placeholder with its title when there is none.
 */
export default function ProjectCover({
    project,
    className,
}: {
    project: Pick<Project, 'id' | 'title' | 'image_url'>;
    className?: string;
}) {
    if (project.image_url) {
        return (
            <img
                src={project.image_url}
                alt={project.title}
                className={cn('aspect-video w-full object-cover', className)}
                loading="lazy"
            />
        );
    }

    return (
        <div
            aria-hidden
            className={cn(
                'flex aspect-video w-full items-center justify-center bg-gradient-to-br p-6',
                gradients[project.id % gradients.length],
                className,
            )}
        >
            <span className="text-center text-2xl font-semibold tracking-tight text-white/90 drop-shadow-sm">
                {project.title}
            </span>
        </div>
    );
}
