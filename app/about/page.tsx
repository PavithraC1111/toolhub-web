import { Reveal } from "@/components/ui/reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About QuickQR",
  description:
    "Learn about QuickQR, a modern QR code generator and scanner built for speed, clarity, and everyday usability.",
  path: "/about",
  keywords: ["about quickqr", "qr code generator and scanner"],
});

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <article className="space-y-5 rounded-[2rem] border border-white/10 bg-quickqr-card/95 p-6 sm:p-8">
          <h1 className="text-3xl font-semibold text-white sm:text-4xl">About QuickQR</h1>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            QuickQR is a modern web tool built to make QR code tasks simple, fast, and reliable.
            Whether you want to create a QR code, share WiFi access, or scan a QR code from an
            image, QuickQR is designed to help you do it without unnecessary friction.
          </p>

          <h2 className="text-2xl font-semibold text-white">What QuickQR Does</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            QuickQR helps users generate and scan QR codes directly in the browser. The platform is
            built for people who want a clean and efficient experience, whether they are creating a
            code for work, business, events, school, or personal use.
          </p>

          <h2 className="text-2xl font-semibold text-white">Our Mission</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            Our mission is to provide simple, fast, and secure QR tools that are easy for anyone to
            use. We believe QR technology should be practical, accessible, and easy to trust.
          </p>

          <h2 className="text-2xl font-semibold text-white">Core Features</h2>
          <h3 className="text-xl font-semibold text-white">QR Generator</h3>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            Create QR codes for links, text, and other common use cases in just a few seconds.
            QuickQR is designed for instant preview and quick downloads.
          </p>
          <h3 className="text-xl font-semibold text-white">WiFi QR</h3>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            Generate a WiFi QR code so guests, customers, or team members can connect to a network
            by scanning instead of typing a password manually.
          </p>
          <h3 className="text-xl font-semibold text-white">Scan QR</h3>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            Upload an image or screenshot and decode the QR code directly in the browser. This is
            useful for saved images, design reviews, campaign testing, and everyday convenience.
          </p>

          <h2 className="text-2xl font-semibold text-white">Why Users Choose QuickQR</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            Users come to QuickQR because they want fast results, clear workflows, minimal design,
            reliable QR tools, and a smoother browser-based experience. We focus on user value
            first so the product remains practical, professional, and easy to use.
          </p>
        </article>
      </Reveal>
    </div>
  );
}
