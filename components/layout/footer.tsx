import Link from "next/link";

const FOOTER_LINKS = [
  { href: "/qr-generator", label: "Create QR Code" },
  { href: "/wifi-qr", label: "WiFi QR" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-sm text-zinc-400">
          © {new Date().getFullYear()} QuickQR. Fast, free QR tools.
        </p>

        <ul className="flex flex-wrap items-center gap-4 text-sm text-zinc-300">
          {FOOTER_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
