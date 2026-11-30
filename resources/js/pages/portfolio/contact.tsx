import { Form, Head, usePage } from '@inertiajs/react';
import { CheckCircle2, Mail, MapPin } from 'lucide-react';
import InputError from '@/components/input-error';
import PageHeader from '@/components/portfolio/page-header';
import SocialLinks from '@/components/portfolio/social-links';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import contactRoutes from '@/routes/contact';

const textareaClassName =
    'flex min-h-36 w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm';

export default function Contact() {
    const { portfolio } = usePage().props;

    return (
        <>
            <Head title="Contact" />

            <PageHeader
                eyebrow="Contact"
                title="Let's work together"
                description="Tell me a bit about your project or just say hello. I usually reply within a day or two."
            />

            <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1fr_20rem]">
                <Form
                    {...contactRoutes.store.form()}
                    resetOnSuccess
                    options={{ preserveScroll: true }}
                    className="grid gap-6 rounded-2xl border bg-card p-6 shadow-sm sm:p-8"
                >
                    {({ processing, errors, recentlySuccessful }) => (
                        <>
                            {recentlySuccessful && (
                                <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
                                    <CheckCircle2 className="size-4 shrink-0" />
                                    Thanks! Your message has been sent.
                                </div>
                            )}

                            <InputError message={errors.form} />

                            <div className="grid gap-6 sm:grid-cols-2">
                                <div className="grid gap-2">
                                    <Label htmlFor="name">Your name</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        required
                                        maxLength={100}
                                        autoComplete="name"
                                        placeholder="Jane Doe"
                                        aria-invalid={!!errors.name}
                                    />
                                    <InputError message={errors.name} />
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email address</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        maxLength={150}
                                        autoComplete="email"
                                        placeholder="jane@example.com"
                                        aria-invalid={!!errors.email}
                                    />
                                    <InputError message={errors.email} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="subject">
                                    Subject{' '}
                                    <span className="font-normal text-muted-foreground">
                                        (optional)
                                    </span>
                                </Label>
                                <Input
                                    id="subject"
                                    name="subject"
                                    maxLength={150}
                                    placeholder="Project enquiry"
                                    aria-invalid={!!errors.subject}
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
                                    className={textareaClassName}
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
                                className="w-full sm:w-auto sm:justify-self-start"
                                data-test="contact-submit"
                            >
                                {processing && <Spinner />}
                                Send message
                            </Button>
                        </>
                    )}
                </Form>

                <aside className="flex flex-col gap-6">
                    <div className="rounded-2xl border bg-card p-6 shadow-sm">
                        <h2 className="font-semibold">Other ways to reach me</h2>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li>
                                <a
                                    href={`mailto:${portfolio.email}`}
                                    className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    <Mail className="size-4" />
                                    {portfolio.email}
                                </a>
                            </li>
                            <li className="inline-flex items-center gap-2 text-muted-foreground">
                                <MapPin className="size-4" />
                                {portfolio.location}
                            </li>
                        </ul>
                        <SocialLinks className="mt-4 -ml-2" showEmail={false} />
                    </div>
                </aside>
            </section>
        </>
    );
}
