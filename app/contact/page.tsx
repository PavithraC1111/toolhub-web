import { Reveal } from "@/components/ui/reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact QuickQR",
  description:
    "Contact QuickQR for questions, feedback, or support related to QR generation, WiFi QR, or QR scanning tools.",
  path: "/contact",
  keywords: ["contact quickqr", "quickqr support"],
});

export default function ContactPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <article className="space-y-5 rounded-[2rem] border border-white/10 bg-quickqr-card/95 p-6 sm:p-8">
          <h1 className="text-3xl font-semibold text-white sm:text-4xl">Contact</h1>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            If you have questions, feedback, or need help using QuickQR, we&apos;re happy to hear from
            you.
          </p>
          <h2 className="text-2xl font-semibold text-white">Support Email</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            <a
              href="mailto:support@quickqr.app"
              className="text-quickqr-primary transition-colors hover:text-quickqr-primary-soft"
            >
              support@quickqr.app
            </a>
          </p>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            Whether you want to report an issue, suggest an improvement, or ask about one of our QR
            tools, please feel free to reach out. We appreciate every message and aim to respond as
            helpfully as possible.
          </p>
        </article>
      </Reveal>
    </div>
  );
}
