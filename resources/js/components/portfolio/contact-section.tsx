import { Form, usePage } from '@inertiajs/react';
import { CheckCircle2, MapPin } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import CvButton from '@/components/portfolio/cv-button';
import SectionHeading from '@/components/portfolio/section-heading';
import SocialLinks from '@/components/portfolio/social-links';
import WallBoard from '@/components/portfolio/wall-board';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import contactRoutes from '@/routes/contact';

const textareaClassName =
    'flex min-h-36 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm';

/** Inputs on the white paper card keep paper colours in both themes. */
const paperInputClassName =
    'border-note-ink/25 bg-white text-note-ink placeholder:text-note-ink/45 dark:bg-white';

/**
 * The closing board: the CV pinned up first, ways to reach me, and the message form.
 */
export default function ContactSection() {
    const { portfolio } = usePage().props;
    const [hasSentMessage, setHasSentMessage] = useState(false);

    return (
        <WallBoard
            id="contact"
            labelledBy="contact-heading"
            className="pt-24 pb-24 md:pt-28 md:pb-32"
        >
            <SectionHeading
                id="contact-heading"
                title="Have a role, a project or an idea worth building?"
                description="Take my CV with you, or send a message and I'll reply by email."
            />

            <div className="mt-12 grid gap-14 md:grid-cols-12 md:gap-8">
                <aside className="flex flex-col gap-9 md:col-span-5 lg:col-span-4">
                    <CvButton variant="card" className="w-fit" />
                    <div>
                        <h3 className="text-sm text-muted-foreground">Email</h3>
                        <a
                            href={`mailto:${portfolio.email}`}
                            className="mt-2 inline-block font-serif text-xl break-all underline decoration-foreground/40 decoration-2 underline-offset-[6px] transition-colors hover:decoration-foreground sm:text-2xl"
                        >
                            {portfolio.email}
                        </a>
                    </div>
                    <div>
                        <h3 className="text-sm text-muted-foreground">
                            Based in
                        </h3>
                        <p className="mt-2 inline-flex items-center gap-2 text-lg">
                            <MapPin
                                className="size-4 text-muted-foreground"
                                aria-hidden
                            />
                            {portfolio.location}
                        </p>
                    </div>
                    <div>
                        <h3 className="text-sm text-muted-foreground">
                            Elsewhere
                        </h3>
                        <SocialLinks className="mt-1 -ml-3" showEmail={false} />
                    </div>
                </aside>

                <div className="paper-shadow bg-white p-6 text-note-ink sm:p-8 md:col-span-7 lg:col-span-7 lg:col-start-6">
                    {hasSentMessage ? (
                        <div role="status" className="flex flex-col gap-5">
                            <CheckCircle2
                                className="size-8 text-note-link"
                                aria-hidden
                            />
                            <h3 className="font-serif text-4xl leading-none tracking-tight">
                                Message sent.
                            </h3>
                            <p className="max-w-prose text-lg text-pretty text-note-ink/80">
                                Thank you for writing. I&apos;ll reply to the
                                email address you gave. While you wait, my CV
                                has the full picture.
                            </p>
                            <button
                                type="button"
                                onClick={() => setHasSentMessage(false)}
                                className="min-h-11 w-fit text-sm font-semibold underline decoration-note-ink/40 decoration-2 underline-offset-[6px] hover:decoration-note-ink"
                            >
                                Send another message
                            </button>
                        </div>
                    ) : (
                        <Form
                            {...contactRoutes.store.form()}
                            resetOnSuccess
                            onSuccess={() => setHasSentMessage(true)}
                            options={{ preserveScroll: true }}
                            className="relative grid gap-6"
                        >
                            {({ processing, errors }) => (
                                <>
                                    <InputError message={errors.form} />

                                    <div className="grid gap-6 sm:grid-cols-2">
                                        <div className="grid gap-2">
                                            <Label htmlFor="name">
                                                Your name
                                            </Label>
                                            <Input
                                                id="name"
                                                name="name"
                                                required
                                                maxLength={100}
                                                autoComplete="name"
                                                placeholder="Jane Doe"
                                                aria-invalid={!!errors.name}
                                                className={paperInputClassName}
                                            />
                                            <InputError message={errors.name} />
                                        </div>
                                        <div className="grid gap-2">
                                            <Label htmlFor="email">
                                                Email address
                                            </Label>
                                            <Input
                                                id="email"
                                                type="email"
                                                name="email"
                                                required
                                                maxLength={150}
                                                autoComplete="email"
                                                placeholder="jane@example.com"
                                                aria-invalid={!!errors.email}
                                                className={paperInputClassName}
                                            />
                                            <InputError
                                                message={errors.email}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="subject">
                                            Subject{' '}
                                            <span className="font-normal text-note-ink/60">
                                                (optional)
                                            </span>
                                        </Label>
                                        <Input
                                            id="subject"
                                            name="subject"
                                            maxLength={150}
                                            placeholder="Project enquiry"
                                            aria-invalid={!!errors.subject}
                                            className={paperInputClassName}
                                        />
                                        <InputError message={errors.subject} />
                                    </div>

                                    <div className="grid gap-2">
                                        <Label htmlFor="message">Message</Label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            required
                                            minLength={10}
                                            maxLength={5000}
                                            rows={6}
                                            placeholder="Hi! I'd love to talk about…"
                                            aria-invalid={!!errors.message}
                                            className={`${textareaClassName} ${paperInputClassName}`}
                                        />
                                        <InputError message={errors.message} />
                                    </div>

                                    {/* Honeypot: hidden from people, but spam bots fill it in. Leave it empty. */}
                                    <div
                                        aria-hidden="true"
                                        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
                                    >
                                        <label htmlFor="website">
                                            Leave this field empty
                                        </label>
                                        <input
                                            id="website"
                                            name="website"
                                            type="text"
                                            tabIndex={-1}
                                            autoComplete="off"
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        disabled={processing}
                                        className="h-12 w-full rounded-md bg-note-ink px-6 text-white hover:bg-note-ink/85 sm:w-auto sm:justify-self-start"
                                        data-test="contact-submit"
                                    >
                                        {processing && <Spinner />}
                                        Send message
                                    </Button>
                                </>
                            )}
                        </Form>
                    )}
                </div>
            </div>
        </WallBoard>
    );
}
