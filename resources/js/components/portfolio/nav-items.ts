export type PortfolioNavItem = {
    title: string;
    /** The id of the section on the one-page home, e.g. "projects" for /#projects. */
    section: string;
};

/**
 * Main navigation: each item jumps to a section of the one-page home. The name in the
 * header returns to the top.
 */
export const portfolioNavItems: PortfolioNavItem[] = [
    { title: 'Projects', section: 'projects' },
    { title: 'Experience', section: 'experience' },
    { title: 'About', section: 'about' },
    { title: 'Contact', section: 'contact' },
];
