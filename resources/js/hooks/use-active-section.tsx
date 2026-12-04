import { useEffect, useState } from 'react';

/**
 * The id of the section currently in the middle of the viewport, for scroll-aware
 * navigation. Returns null when none of the sections is in view (or when disabled).
 */
export function useActiveSection(
    sectionIds: string[],
    enabled = true,
): string | null {
    const [activeId, setActiveId] = useState<string | null>(null);
    const key = sectionIds.join('|');

    useEffect(() => {
        if (!enabled || typeof IntersectionObserver === 'undefined') {
            return;
        }

        const elements = key
            .split('|')
            .map((id) => document.getElementById(id))
            .filter((element): element is HTMLElement => element !== null);

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.find((entry) => entry.isIntersecting);

                if (visible) {
                    setActiveId(visible.target.id);
                }
            },
            { rootMargin: '-45% 0px -50% 0px' },
        );

        elements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, [key, enabled]);

    return enabled ? activeId : null;
}
