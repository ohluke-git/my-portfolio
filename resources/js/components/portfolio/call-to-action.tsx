import { Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { contact } from '@/routes';

export default function CallToAction() {
    return (
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
            <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12">
                <div
                    aria-hidden
                    className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-indigo-500/40 blur-3xl"
                />
                <h2 className="relative text-3xl font-semibold tracking-tight">
                    Let&apos;s build something together
                </h2>
                <p className="relative mx-auto mt-3 max-w-xl opacity-80">
                    Have a project in mind or just want to say hi? My inbox is
                    always open.
                </p>
                <Button
                    asChild
                    size="lg"
                    variant="secondary"
                    className="relative mt-8"
                >
                    <Link href={contact()}>Get in touch</Link>
                </Button>
            </div>
        </section>
    );
}
