import type { ReactNode } from 'react';
import SiteFooter from '@/components/portfolio/site-footer';
import SiteHeader from '@/components/portfolio/site-header';

export default function PortfolioLayout({ children }: { children: ReactNode }) {
    return (
        <div className="portfolio-theme flex min-h-screen flex-col bg-background text-foreground">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
        </div>
    );
}
