import { ButtonLink } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] w-full max-w-4xl flex-col items-center justify-center gap-4 px-4 py-16 text-center sm:px-6">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">404</p>
      <h1 className="text-3xl font-semibold text-white">Page not found</h1>
      <p className="max-w-md text-sm leading-7 text-zinc-400">
        The page you are trying to access does not exist or has been moved.
      </p>
      <ButtonLink href="/">Go Home</ButtonLink>
    </section>
  );
}
