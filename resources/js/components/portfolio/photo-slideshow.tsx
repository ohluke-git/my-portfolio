import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';
import { cn } from '@/lib/utils';
import type { ProjectImage } from '@/types';

const SLIDE_DURATION_MS = 3000;

/**
 * Event photos in one frame that moves to the next photo every few seconds. Viewers can step
 * through with the arrows, pause it, or open a photo full size. It holds still while the pointer
 * or keyboard focus is on the photo, and starts paused when the viewer prefers reduced motion.
 */
export default function PhotoSlideshow({
    photos,
    title,
    className,
}: {
    photos: ProjectImage[];
    title: string;
    className?: string;
}) {
    const prefersReducedMotion = usePrefersReducedMotion();
    const [activeIndex, setActiveIndex] = useState(0);
    const [pausedByViewer, setPausedByViewer] = useState<boolean | null>(null);
    const [isHeld, setIsHeld] = useState(false);

    const isPaused = pausedByViewer ?? prefersReducedMotion;
    const hasSeveral = photos.length > 1;
    const isPlaying = hasSeveral && !isPaused && !isHeld;
    const active = photos[activeIndex];

    const showPhoto = (index: number) =>
        setActiveIndex((index + photos.length) % photos.length);

    useEffect(() => {
        if (!isPlaying) {
            return;
        }

        const timer = window.setTimeout(
            () => setActiveIndex((index) => (index + 1) % photos.length),
            SLIDE_DURATION_MS,
        );

        return () => window.clearTimeout(timer);
    }, [isPlaying, activeIndex, photos.length]);

    return (
        <figure className={cn('w-full', className)}>
            <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open “${active.caption ?? title}” full size (opens in a new tab)`}
                onMouseEnter={() => setIsHeld(true)}
                onMouseLeave={() => setIsHeld(false)}
                onFocus={() => setIsHeld(true)}
                onBlur={() => setIsHeld(false)}
                className="relative block aspect-[4/3] overflow-hidden border bg-muted"
            >
                {photos.map((photo, index) => (
                    <img
                        key={photo.url}
                        src={photo.url}
                        alt={
                            index === activeIndex
                                ? (photo.caption ?? title)
                                : ''
                        }
                        aria-hidden={index !== activeIndex}
                        decoding="async"
                        className={cn(
                            'absolute inset-0 size-full object-cover object-[center_30%] transition-opacity duration-700 motion-reduce:transition-none',
                            index === activeIndex ? 'opacity-100' : 'opacity-0',
                        )}
                    />
                ))}
            </a>

            <figcaption className="flex items-stretch justify-between border-x border-b">
                <p
                    className="flex min-h-11 items-start gap-3 px-4 py-3 text-sm text-pretty"
                    aria-live={isPlaying ? 'off' : 'polite'}
                >
                    <span className="meta shrink-0 pt-px">
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(photos.length).padStart(2, '0')}
                    </span>
                    <span>{active.caption}</span>
                </p>
                {hasSeveral && (
                    <div className="flex shrink-0">
                        <button
                            type="button"
                            onClick={() => showPhoto(activeIndex - 1)}
                            aria-label="Previous photo"
                            className="flex min-h-11 w-11 items-center justify-center border-l transition-colors hover:bg-foreground hover:text-background"
                        >
                            <ArrowLeft className="size-4" aria-hidden />
                        </button>
                        <button
                            type="button"
                            onClick={() => setPausedByViewer(!isPaused)}
                            aria-label={
                                isPaused ? 'Play slideshow' : 'Pause slideshow'
                            }
                            className="flex min-h-11 w-11 items-center justify-center border-l transition-colors hover:bg-foreground hover:text-background"
                        >
                            {isPaused ? (
                                <Play className="size-4" aria-hidden />
                            ) : (
                                <Pause className="size-4" aria-hidden />
                            )}
                        </button>
                        <button
                            type="button"
                            onClick={() => showPhoto(activeIndex + 1)}
                            aria-label="Next photo"
                            className="flex min-h-11 w-11 items-center justify-center border-l transition-colors hover:bg-foreground hover:text-background"
                        >
                            <ArrowRight className="size-4" aria-hidden />
                        </button>
                    </div>
                )}
            </figcaption>
        </figure>
    );
}
