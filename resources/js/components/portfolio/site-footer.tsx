import { usePage } from '@inertiajs/react';
import SocialLinks from '@/components/portfolio/social-links';

export default function SiteFooter() {
    const { portfolio } = usePage().props;

    return (
        <footer className="border-t">
            <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="font-serif text-3xl leading-tight tracking-tight">
                        {portfolio.name}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                        {portfolio.role} · {portfolio.location}
                    </p>
                </div>
                <SocialLinks className="-ml-3 md:ml-0" />
            </div>
            <div className="mx-auto flex max-w-6xl flex-col gap-1 border-t px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:justify-between sm:px-8">
                <p>
                    © {new Date().getFullYear()} {portfolio.name}
                </p>
                <p>This site is built with Laravel, Inertia and React.</p>
            </div>
        </footer>
    );
}
