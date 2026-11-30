import type { InertiaLinkProps } from '@inertiajs/react';
import { about, contact, experience, home } from '@/routes';
import projects from '@/routes/projects';

export type PortfolioNavItem = {
    title: string;
    href: NonNullable<InertiaLinkProps['href']>;
    /** Also highlight this item on child pages, e.g. /projects/my-project. */
    matchChildren?: boolean;
};

export const portfolioNavItems: PortfolioNavItem[] = [
    { title: 'Home', href: home() },
    { title: 'About', href: about() },
    { title: 'Projects', href: projects.index(), matchChildren: true },
    { title: 'Experience', href: experience() },
    { title: 'Contact', href: contact() },
];
