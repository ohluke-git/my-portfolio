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

export type ProjectImage = {
    url: string;
    caption: string | null;
};

export type Project = {
    id: number;
    title: string;
    slug: string;
    summary: string;
    role: string | null;
    status: string | null;
    awards: string[] | null;
    description: string | null;
    tech_stack: string[] | null;
    image_url: string | null;
    gallery_urls: ProjectImage[];
    photo_urls: ProjectImage[];
    event_title: string | null;
    event_summary: string | null;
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
    type: 'work' | 'leadership' | 'education' | 'training';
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

export type Proof = {
    text: string;
    source: string;
};

export type Pillar = {
    title: string;
    role: string;
    proof: Proof[];
};

export type ProofFigure = {
    figure: string;
    text: string;
    source: string;
    date: string | null;
};

export type StackItem = {
    name: string;
    logoUrl: string;
    color: string;
    ink: string;
    size: 'sm' | 'md' | 'lg';
    role: string;
    usedIn: { label: string; slug: string | null }[];
    pillar: string | null;
    proof: string | null;
};

export type PhotoAlbum = {
    title: string;
    description: string | null;
    photos: ProjectImage[];
};

export type Recognition = {
    title: string;
    issuer: string;
    date: string;
};
