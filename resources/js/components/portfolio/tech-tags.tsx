import { Badge } from '@/components/ui/badge';

export default function TechTags({ tags }: { tags: string[] | null }) {
    if (!tags?.length) {
        return null;
    }

    return (
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
            {tags.map((tag) => (
                <li key={tag}>
                    <Badge variant="secondary">{tag}</Badge>
                </li>
            ))}
        </ul>
    );
}
