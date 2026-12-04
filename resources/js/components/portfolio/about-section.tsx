import { usePage } from '@inertiajs/react';
import PhotoSlideshow from '@/components/portfolio/photo-slideshow';
import SectionHeading from '@/components/portfolio/section-heading';
import SocialLinks from '@/components/portfolio/social-links';
import WallBoard from '@/components/portfolio/wall-board';
import { useInitials } from '@/hooks/use-initials';
import type { PhotoAlbum, Recognition } from '@/types';

/**
 * Who I am: the formal portrait and quick facts, the bio, recognition, and the
 * Research Congress and student council photo albums.
 */
export default function AboutSection({
    bio,
    facts,
    recognition,
    photoAlbums,
}: {
    bio: string[];
    facts: Record<string, string>;
    recognition: Recognition[];
    photoAlbums: PhotoAlbum[];
}) {
    const { portfolio } = usePage().props;
    const getInitials = useInitials();
    const [lede, ...paragraphs] = bio;
    const albums = photoAlbums.filter((album) => album.photos.length > 0);

    return (
        <WallBoard
            id="about"
            labelledBy="about-heading"
            className="pt-24 md:pt-28"
        >
            <SectionHeading
                id="about-heading"
                title="Developer, project manager, student leader."
            />

            <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-8">
                <aside className="flex flex-col gap-8 md:col-span-4">
                    {portfolio.avatarUrl ? (
                        <img
                            src={portfolio.avatarUrl}
                            alt={`Portrait of ${portfolio.name}`}
                            loading="lazy"
                            className="paper-shadow aspect-[3/4] w-full max-w-60 rotate-[-1.5deg] border-8 border-white object-cover md:max-w-xs"
                        />
                    ) : (
                        <div
                            aria-hidden
                            className="flex aspect-[3/4] w-full max-w-60 items-center justify-center bg-muted font-serif text-7xl md:max-w-xs"
                        >
                            {getInitials(portfolio.name)}
                        </div>
                    )}

                    <dl className="border-t text-sm">
                        {Object.entries(facts).map(([label, value]) => (
                            <div
                                key={label}
                                className="flex items-baseline justify-between gap-4 border-b py-3"
                            >
                                <dt className="text-muted-foreground">
                                    {label}
                                </dt>
                                <dd className="text-right font-medium">
                                    {value}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <SocialLinks className="-ml-3" />
                </aside>

                <div className="md:col-span-8 md:pl-8">
                    {lede && (
                        <p className="font-serif text-xl leading-snug tracking-tight text-pretty sm:text-2xl">
                            {lede}
                        </p>
                    )}
                    <div className="mt-8 max-w-prose space-y-6 text-lg leading-relaxed text-pretty text-muted-foreground">
                        {paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>

                    {recognition.length > 0 && (
                        <section
                            aria-labelledby="recognition-heading"
                            className="mt-14"
                        >
                            <h3
                                id="recognition-heading"
                                className="font-serif text-3xl leading-none tracking-tight"
                            >
                                Recognition
                            </h3>
                            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                                {recognition.map((item, index) => (
                                    <li
                                        key={item.title}
                                        style={{
                                            rotate: `${index % 2 === 0 ? -0.6 : 0.7}deg`,
                                        }}
                                        className="paper-shadow bg-white px-5 py-4 text-note-ink"
                                    >
                                        <p className="font-mono text-xs tracking-wide text-note-ink/70">
                                            {item.date}
                                        </p>
                                        <p className="mt-1.5 font-semibold">
                                            {item.title}
                                        </p>
                                        <p className="mt-0.5 text-sm text-note-ink/75">
                                            {item.issuer}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>
            </div>

            {albums.length > 0 && (
                <div className="mt-16 grid gap-16 border-t pt-12 md:grid-cols-2 md:gap-8">
                    {albums.map((album) => (
                        <article key={album.title} className="flex flex-col">
                            <h3 className="font-serif text-3xl leading-none tracking-tight text-balance">
                                {album.title}
                            </h3>
                            {album.description && (
                                <p className="mt-4 text-pretty text-muted-foreground">
                                    {album.description}
                                </p>
                            )}
                            <PhotoSlideshow
                                photos={album.photos}
                                title={album.title}
                                className="mt-6 md:mt-auto md:pt-6"
                            />
                        </article>
                    ))}
                </div>
            )}
        </WallBoard>
    );
}
