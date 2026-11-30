import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Download } from 'lucide-react';
import CallToAction from '@/components/portfolio/call-to-action';
import PageHeader from '@/components/portfolio/page-header';
import SectionHeading from '@/components/portfolio/section-heading';
import SocialLinks from '@/components/portfolio/social-links';
import TestimonialList from '@/components/portfolio/testimonial-list';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useInitials } from '@/hooks/use-initials';
import { experience } from '@/routes';
import type { Testimonial } from '@/types';

type Props = {
    bio: string[];
    facts: Record<string, string>;
    testimonials: Testimonial[];
};

export default function About({ bio, facts, testimonials }: Props) {
    const { portfolio } = usePage().props;
    const getInitials = useInitials();

    return (
        <>
            <Head title="About" />

            <PageHeader
                eyebrow="About me"
                title={`${portfolio.role} based in ${portfolio.location}`}
                description={portfolio.tagline}
            />

            <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_18rem]">
                <div className="space-y-5 text-lg leading-relaxed text-pretty text-muted-foreground">
                    {bio.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}

                    <div className="flex flex-wrap gap-3 pt-4">
                        <Button asChild>
                            <Link href={experience()}>
                                Skills & experience <ArrowRight />
                            </Link>
                        </Button>
                        {portfolio.cvUrl && (
                            <Button asChild variant="outline">
                                <a href={portfolio.cvUrl} download>
                                    <Download /> Download CV
                                </a>
                            </Button>
                        )}
                    </div>
                </div>

                <aside className="flex flex-col gap-6">
                    <Avatar className="size-40 rounded-2xl shadow-lg ring-1 ring-border">
                        {portfolio.avatarUrl && (
                            <AvatarImage
                                src={portfolio.avatarUrl}
                                alt={portfolio.name}
                                className="object-cover"
                            />
                        )}
                        <AvatarFallback className="rounded-2xl bg-gradient-to-br from-indigo-500 to-pink-500 text-4xl font-semibold text-white">
                            {getInitials(portfolio.name)}
                        </AvatarFallback>
                    </Avatar>

                    <dl className="divide-y rounded-xl border bg-card">
                        {Object.entries(facts).map(([label, value]) => (
                            <div
                                key={label}
                                className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                            >
                                <dt className="text-muted-foreground">
                                    {label}
                                </dt>
                                <dd className="font-semibold">{value}</dd>
                            </div>
                        ))}
                    </dl>

                    <SocialLinks className="-ml-2" />
                </aside>
            </section>

            {testimonials.length > 0 && (
                <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
                    <SectionHeading
                        eyebrow="Kind words"
                        title="What people say"
                    />
                    <div className="mt-10">
                        <TestimonialList testimonials={testimonials} />
                    </div>
                </section>
            )}

            <CallToAction />
        </>
    );
}
