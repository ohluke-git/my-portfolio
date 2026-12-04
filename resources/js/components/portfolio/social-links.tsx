import { usePage } from '@inertiajs/react';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const icons: Record<string, { icon: LucideIcon; label: string }> = {
    github: { icon: Github, label: 'GitHub' },
    linkedin: { icon: Linkedin, label: 'LinkedIn' },
    x: { icon: Twitter, label: 'X (Twitter)' },
};

export default function SocialLinks({
    className,
    showEmail = true,
}: {
    className?: string;
    showEmail?: boolean;
}) {
    const { portfolio } = usePage().props;

    return (
        <div className={cn('flex items-center gap-1', className)}>
            {Object.entries(portfolio.socials).map(([network, url]) => {
                const social = icons[network];

                if (!social || !url) {
                    return null;
                }

                const Icon = social.icon;

                return (
                    <a
                        key={network}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                        className="flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <Icon className="size-5" />
                    </a>
                );
            })}
            {showEmail && (
                <a
                    href={`mailto:${portfolio.email}`}
                    aria-label="Email"
                    title="Email"
                    className="flex size-11 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                >
                    <Mail className="size-5" />
                </a>
            )}
        </div>
    );
}
