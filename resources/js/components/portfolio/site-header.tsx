import { Link, usePage } from '@inertiajs/react';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { portfolioNavItems } from '@/components/portfolio/nav-items';
import ThemeToggle from '@/components/portfolio/theme-toggle';
import { Button } from '@/components/ui/button';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { useInitials } from '@/hooks/use-initials';
import { cn } from '@/lib/utils';
import { contact, home } from '@/routes';

export default function SiteHeader() {
    const { portfolio } = usePage().props;
    const getInitials = useInitials();
    const { isCurrentUrl, isCurrentOrParentUrl } = useCurrentUrl();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const isActive = (item: (typeof portfolioNavItems)[number]) =>
        item.matchChildren
            ? isCurrentOrParentUrl(item.href)
            : isCurrentUrl(item.href);

    return (
        <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                <Link
                    href={home()}
                    className="flex items-center gap-2.5 font-semibold tracking-tight"
                >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                        {getInitials(portfolio.name)}
                    </span>
                    <span className="hidden sm:inline">{portfolio.name}</span>
                </Link>

                <nav
                    aria-label="Main"
                    className="hidden items-center gap-1 md:flex"
                >
                    {portfolioNavItems.map((item) => (
                        <Link
                            key={item.title}
                            href={item.href}
                            prefetch
                            className={cn(
                                'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground',
                                isActive(item) && 'bg-accent text-foreground',
                            )}
                        >
                            {item.title}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-1">
                    <ThemeToggle />

                    {portfolio.cvUrl && (
                        <Button
                            asChild
                            size="sm"
                            variant="outline"
                            className="ml-1 hidden md:inline-flex"
                        >
                            <a href={portfolio.cvUrl} download>
                                Download CV
                            </a>
                        </Button>
                    )}

                    <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                        <SheetTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="md:hidden"
                                aria-label="Open menu"
                            >
                                <Menu className="size-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-72">
                            <SheetHeader>
                                <SheetTitle className="text-left">
                                    {portfolio.name}
                                </SheetTitle>
                            </SheetHeader>
                            <nav
                                aria-label="Mobile"
                                className="flex flex-col gap-1 px-4"
                            >
                                {portfolioNavItems.map((item) => (
                                    <Link
                                        key={item.title}
                                        href={item.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={cn(
                                            'rounded-md px-3 py-2.5 font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground',
                                            isActive(item) &&
                                                'bg-accent text-foreground',
                                        )}
                                    >
                                        {item.title}
                                    </Link>
                                ))}
                            </nav>
                            <div className="mt-auto flex flex-col gap-2 p-4">
                                <Button asChild>
                                    <Link
                                        href={contact()}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Get in touch
                                    </Link>
                                </Button>
                                {portfolio.cvUrl && (
                                    <Button asChild variant="outline">
                                        <a href={portfolio.cvUrl} download>
                                            Download CV
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
