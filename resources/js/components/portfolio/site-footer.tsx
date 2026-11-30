import { Link, usePage } from '@inertiajs/react';
import { portfolioNavItems } from '@/components/portfolio/nav-items';
import SocialLinks from '@/components/portfolio/social-links';

export default function SiteFooter() {
    const { portfolio } = usePage().props;

    return (
        <footer className="border-t border-border/60">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="font-semibold">{portfolio.name}</p>
                    <p className="text-sm text-muted-foreground">
                        {portfolio.role} · {portfolio.location}
                    </p>
                </div>

                <nav
                    aria-label="Footer"
                    className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"
                >
                    {portfolioNavItems.map((item) => (
                        <Link
                            key={item.title}
                            href={item.href}
                            className="transition-colors hover:text-foreground"
                        >
                            {item.title}
                        </Link>
                    ))}
                </nav>

                <SocialLinks className="-ml-2 md:ml-0" />
            </div>
            <p className="pb-8 text-center text-xs text-muted-foreground">
                © {new Date().getFullYear()} {portfolio.name}. All rights
                reserved.
            </p>
        </footer>
    );
}
