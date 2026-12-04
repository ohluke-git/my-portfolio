import { Link, usePage } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import CvButton from '@/components/portfolio/cv-button';
import { home } from '@/routes';

/**
 * The closing block on every page: a last board on the wall, with the CV pinned to it
 * first, then ways to get in touch.
 */
export default function CallToAction() {
    const { portfolio } = usePage().props;

    return (
        <section
            aria-labelledby="cta-heading"
            className="px-3 py-20 sm:px-6 md:py-28"
        >
            <div className="mx-auto max-w-7xl rounded-[22px] border-[10px] border-wall-frame bg-card px-6 py-14 sm:px-10 md:py-20 lg:px-14">
                <h2
                    id="cta-heading"
                    className="max-w-3xl font-serif text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl"
                >
                    Have a role, a project or an idea worth building?
                </h2>
                <p className="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
                    Take my CV with you, or write to me directly.
                </p>
                <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10">
                    <CvButton variant="card" className="w-fit" />
                    <a
                        href={`mailto:${portfolio.email}`}
                        className="w-fit text-lg break-all underline decoration-foreground/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-foreground"
                    >
                        {portfolio.email}
                    </a>
                    <Link
                        href={`${home.url()}#contact`}
                        className="group inline-flex min-h-11 w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                        Contact form
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
