import { cn } from '@/lib/utils';

export default function TechTags({
    tags,
    className,
}: {
    tags: string[] | null;
    className?: string;
}) {
    if (!tags?.length) {
        return null;
    }

    return (
        <ul
            className={cn(
                'flex flex-wrap gap-x-2 text-sm text-muted-foreground',
                className,
            )}
            aria-label="Technologies"
        >
            {tags.map((tag, index) => (
                <li key={tag}>
                    {tag}
                    {index < tags.length - 1 && (
                        <span aria-hidden className="ml-2">
                            ·
                        </span>
                    )}
                </li>
            ))}
        </ul>
    );
}
