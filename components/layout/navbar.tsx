"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/qr-generator", label: "QR Generator" },
  { href: "/wifi-qr", label: "WiFi QR" },
  { href: "/scan-qr", label: "QR Scanner" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={[
        "sticky top-0 z-20 border-b border-white/10 backdrop-blur transition-[background-color,box-shadow,border-color] duration-300 ease-in-out",
        isScrolled
          ? "border-white/12 bg-quickqr-bg/88 shadow-[0_10px_30px_rgba(0,0,0,0.28)]"
          : "bg-quickqr-bg/72",
      ].join(" ")}
    >
      <nav
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link href="/" className="text-lg font-semibold tracking-tight text-white">
          Quick<span className="text-quickqr-primary">QR</span>
        </Link>

        <ul className="flex items-center gap-4 text-sm text-zinc-200 sm:gap-6">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={[
                  "rounded-full px-3 py-2 transition-all duration-300 ease-in-out hover:bg-white/5 hover:text-white",
                  pathname === link.href ? "bg-white/6 text-white" : "",
                ].join(" ")}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
