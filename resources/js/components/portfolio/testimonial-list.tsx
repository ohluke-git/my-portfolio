import { Quote } from 'lucide-react';
import type { Testimonial } from '@/types';

export default function TestimonialList({
    testimonials,
}: {
    testimonials: Testimonial[];
}) {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
                <figure
                    key={testimonial.id}
                    className="flex flex-col gap-4 rounded-xl border bg-card p-6 shadow-sm"
                >
                    <Quote className="size-6 text-indigo-500" aria-hidden />
                    <blockquote className="flex-1 text-pretty">
                        “{testimonial.quote}”
                    </blockquote>
                    <figcaption className="text-sm">
                        <span className="font-semibold">
                            {testimonial.author_name}
                        </span>
                        {(testimonial.author_role || testimonial.company) && (
                            <span className="text-muted-foreground">
                                {' · '}
                                {[testimonial.author_role, testimonial.company]
                                    .filter(Boolean)
                                    .join(', ')}
                            </span>
                        )}
                    </figcaption>
                </figure>
            ))}
        </div>
    );
}
