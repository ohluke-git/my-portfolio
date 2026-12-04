import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { ProjectImage } from '@/types';

/**
 * A screenshot viewer: one large image with previous/next controls and a row of thumbnails.
 */
export default function ProjectGallery({
    images,
    title,
}: {
    images: ProjectImage[];
    title: string;
}) {
    const [activeIndex, setActiveIndex] = useState(0);
    const active = images[activeIndex];

    const showImage = (index: number) =>
        setActiveIndex((index + images.length) % images.length);

    return (
        <div>
            <div className="relative overflow-hidden border bg-muted">
                <a
                    href={active.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open “${active.caption ?? title}” full size (opens in a new tab)`}
                >
                    <img
                        src={active.url}
                        alt={active.caption ?? title}
                        className="aspect-[16/10] w-full object-cover object-top"
                    />
                </a>
            </div>

            <div className="flex items-stretch justify-between border-x border-b">
                <p className="flex items-center gap-4 px-4 py-3 text-sm">
                    <span className="meta">
                        {String(activeIndex + 1).padStart(2, '0')} /{' '}
                        {String(images.length).padStart(2, '0')}
                    </span>
                    <span>{active.caption}</span>
                </p>
                {images.length > 1 && (
                    <div className="flex shrink-0">
                        <button
                            type="button"
                            onClick={() => showImage(activeIndex - 1)}
                            aria-label="Previous screenshot"
                            className="flex min-h-11 w-12 items-center justify-center border-l transition-colors hover:bg-foreground hover:text-background"
                        >
                            <ArrowLeft className="size-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => showImage(activeIndex + 1)}
                            aria-label="Next screenshot"
                            className="flex min-h-11 w-12 items-center justify-center border-l transition-colors hover:bg-foreground hover:text-background"
                        >
                            <ArrowRight className="size-4" />
                        </button>
                    </div>
                )}
            </div>

            {images.length > 1 && (
                <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
                    {images.map((image, index) => (
                        <li key={image.url}>
                            <button
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Show screenshot: ${image.caption ?? index + 1}`}
                                aria-current={
                                    index === activeIndex ? 'true' : undefined
                                }
                                className={cn(
                                    'block w-full overflow-hidden border-2 transition',
                                    index === activeIndex
                                        ? 'border-signal'
                                        : 'border-transparent opacity-60 hover:opacity-100',
                                )}
                            >
                                <img
                                    src={image.url}
                                    alt=""
                                    loading="lazy"
                                    className="aspect-[16/10] w-full object-cover object-top"
                                />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
