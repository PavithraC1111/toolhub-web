import { Reveal } from "@/components/ui/reveal";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Read the QuickQR privacy policy to understand how information, cookies, analytics, and Google AdSense may be used on the site.",
  path: "/privacy-policy",
  keywords: ["quickqr privacy policy", "qr generator privacy", "google adsense privacy"],
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <Reveal>
        <article className="space-y-5 rounded-[2rem] border border-white/10 bg-quickqr-card/95 p-6 sm:p-8">
          <h1 className="text-3xl font-semibold text-white sm:text-4xl">Privacy Policy</h1>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            QuickQR respects your privacy and is committed to protecting the information you share
            while using our website. This Privacy Policy explains what information may be
            collected, how it may be used, and how advertising services such as Google AdSense may
            operate on the site.
          </p>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            By using QuickQR, you agree to the practices described in this policy.
          </p>

          <h2 className="text-2xl font-semibold text-white">Introduction</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            QuickQR provides online QR tools, including a QR code generator, WiFi QR generator,
            and QR scanner. We aim to keep the platform simple, useful, and transparent. This
            policy applies to all pages and tools available on the QuickQR website.
          </p>

          <h2 className="text-2xl font-semibold text-white">Information We Collect</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            We may collect limited information to operate the website, improve performance, and
            maintain a safe user experience.
          </p>

          <h3 className="text-xl font-semibold text-white">Information you provide</h3>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            If you contact us directly, we may receive your email address, the contents of your
            message, and any other details you choose to include in your support request.
          </p>

          <h3 className="text-xl font-semibold text-white">Automatically collected information</h3>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            When you visit QuickQR, certain technical information may be collected automatically,
            including your IP address, browser type, device type, operating system, referring
            source, pages visited, time spent on pages, and general usage behavior on the site.
          </p>

          <h3 className="text-xl font-semibold text-white">Cookies and similar technologies</h3>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            QuickQR may use cookies and similar technologies to improve site functionality,
            remember preferences, measure traffic patterns, and support advertising or analytics
            services.
          </p>

          <h2 className="text-2xl font-semibold text-white">Google AdSense</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            QuickQR may use Google AdSense to display advertisements. Google and its partners may
            use cookies to show ads based on your visit to this site and other websites.
          </p>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            Google AdSense may collect and process browser activity, device information,
            approximate location, and ad interaction data to deliver relevant ads and measure ad
            performance. Users can learn more about how Google uses data by visiting Google&apos;s
            privacy and advertising pages, and users can manage ad personalization through Google
            Ad Settings.
          </p>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            QuickQR does not control the specific ads shown by Google AdSense and does not
            encourage invalid clicks, fake traffic, or any activity that violates advertising
            policies.
          </p>

          <h2 className="text-2xl font-semibold text-white">Third-Party Services</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            QuickQR may use third-party services to support hosting, analytics, performance, and
            advertising. These services may collect technical information as part of normal website
            operation. Third-party providers may include Google AdSense, analytics providers, and
            hosting or infrastructure services.
          </p>

          <h2 className="text-2xl font-semibold text-white">Data Protection</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            We take reasonable steps to protect website data and reduce the risk of unauthorized
            access, misuse, or loss. However, no internet-based service can guarantee absolute
            security. Users should avoid entering highly sensitive personal or confidential
            information into public QR content fields unless they understand how that information
            will be encoded and used.
          </p>

          <h2 className="text-2xl font-semibold text-white">User Rights</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            Depending on your location, you may have rights related to your personal information,
            including the right to request access, request correction of inaccurate information,
            request deletion where applicable, object to certain processing activities, and manage
            cookie settings through your browser.
          </p>

          <h2 className="text-2xl font-semibold text-white">Contact Information</h2>
          <p className="text-sm leading-7 text-zinc-400 sm:text-base">
            If you have questions about this Privacy Policy or how information is handled on
            QuickQR, please contact us at support@quickqr.app.
          </p>
        </article>
      </Reveal>
    </div>
  );
}
