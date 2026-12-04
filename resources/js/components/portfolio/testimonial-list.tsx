import type { Testimonial } from '@/types';

export default function TestimonialList({
    testimonials,
}: {
    testimonials: Testimonial[];
}) {
    return (
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {testimonials.map((testimonial) => (
                <figure
                    key={testimonial.id}
                    className="flex flex-col gap-5 border-t pt-6"
                >
                    <blockquote className="font-serif text-2xl leading-snug text-pretty">
                        “{testimonial.quote}”
                    </blockquote>
                    <figcaption className="text-sm">
                        <span className="font-medium">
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
