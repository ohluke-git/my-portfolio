export type PortfolioProfile = {
    name: string;
    role: string;
    tagline: string;
    intro: string;
    location: string;
    email: string;
    availableForWork: boolean;
    avatarUrl: string | null;
    cvUrl: string | null;
    socials: Partial<Record<'github' | 'linkedin' | 'x', string>>;
};

export type Project = {
    id: number;
    title: string;
    slug: string;
    summary: string;
    description: string | null;
    tech_stack: string[] | null;
    image_url: string | null;
    live_url: string | null;
    repo_url: string | null;
    is_featured: boolean;
};

export type Skill = {
    id: number;
    name: string;
    category: string;
    level: number;
};

export type SkillGroup = {
    category: string;
    skills: Skill[];
};

export type Experience = {
    id: number;
    type: 'work' | 'education';
    title: string;
    organization: string;
    location: string | null;
    description: string | null;
    period: string;
};

export type Testimonial = {
    id: number;
    author_name: string;
    author_role: string | null;
    company: string | null;
    quote: string;
};
