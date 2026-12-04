import { Link, usePage } from '@inertiajs/react';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import CvButton from '@/components/portfolio/cv-button';
import { portfolioNavItems } from '@/components/portfolio/nav-items';
import ThemeToggle from '@/components/portfolio/theme-toggle';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { useActiveSection } from '@/hooks/use-active-section';
import { cn } from '@/lib/utils';
import { home } from '@/routes';

const sectionIds = portfolioNavItems.map((item) => item.section);

export default function SiteHeader() {
    const { portfolio } = usePage().props;
    const { url } = usePage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const path = url.split(/[?#]/)[0];
    const isHome = path === '/' || path === '';
    const isProjectPage = path.startsWith('/projects/');
    const activeSection = useActiveSection(sectionIds, isHome);

    /** On the home page the bar jumps within the page; elsewhere it goes home first. */
    const hrefFor = (section: string) =>
        isHome ? `#${section}` : `${home.url()}#${section}`;

    const isActive = (section: string) =>
        isHome
            ? activeSection === section
            : isProjectPage && section === 'projects';

    return (
        <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-sm">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
                <Link
                    href={home()}
                    className="min-w-0 truncate font-serif text-base leading-none tracking-tight transition-opacity hover:opacity-75 min-[400px]:text-lg sm:text-2xl"
                >
                    {portfolio.name}
                </Link>

                <nav
                    aria-label="Main"
                    className="hidden items-center gap-8 md:flex"
                >
                    {portfolioNavItems.map((item) => (
                        <a
                            key={item.section}
                            href={hrefFor(item.section)}
                            aria-current={
                                isActive(item.section) ? 'location' : undefined
                            }
                            className={cn(
                                'text-sm text-muted-foreground underline-offset-[6px] transition-colors hover:text-foreground',
                                isActive(item.section) &&
                                    'text-foreground underline decoration-signal decoration-2',
                            )}
                        >
                            {item.title}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-1">
                    <CvButton size="compact" className="mr-1" />
                    <ThemeToggle className="hidden md:inline-flex" />

                    <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                        <SheetTrigger asChild>
                            <button
                                type="button"
                                className="flex size-11 items-center justify-center transition-opacity hover:opacity-75 md:hidden"
                                aria-label="Open menu"
                            >
                                <Menu className="size-5" />
                            </button>
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="w-80 bg-background"
                        >
                            <SheetHeader>
                                <SheetTitle className="text-left font-serif text-2xl">
                                    <Link
                                        href={home()}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {portfolio.name}
                                    </Link>
                                </SheetTitle>
                            </SheetHeader>
                            <nav
                                aria-label="Mobile"
                                className="flex flex-col border-t px-4"
                            >
                                {portfolioNavItems.map((item) => (
                                    <a
                                        key={item.section}
                                        href={hrefFor(item.section)}
                                        onClick={() => setIsMenuOpen(false)}
                                        aria-current={
                                            isActive(item.section)
                                                ? 'location'
                                                : undefined
                                        }
                                        className={cn(
                                            'border-b py-4 font-serif text-3xl underline-offset-8 transition-opacity hover:opacity-75',
                                            isActive(item.section) &&
                                                'underline decoration-signal decoration-2',
                                        )}
                                    >
                                        {item.title}
                                    </a>
                                ))}
                            </nav>
                            <div className="mt-auto flex items-center gap-2 p-4">
                                <CvButton className="flex-1 justify-center" />
                                <ThemeToggle className="border" />
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
