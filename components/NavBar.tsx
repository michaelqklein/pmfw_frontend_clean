"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
const links = [
  { href: "/piano-teacher", label: "Piano Lessons" },
  { href: "/grade-5-theory", label: "Grade 5 Theory" },
  { href: "/about", label: "About" },
  { href: "/reviews", label: "Reviews" },
  { href: "/lessons/faq", label: "FAQ" },
  { href: "/cancellation-policy", label: "Cancellation Policy" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (href: string) => {
    const active = pathname === href;
    const base = "block whitespace-nowrap px-3 lg:px-2 xl:px-3 lg:text-sm xl:text-base py-1.5 rounded-lg border-2 font-bold transition-colors";
    if (href === "/contact") {
      return `${base} bg-green-600 text-white hover:bg-green-500 ${
        active ? "border-green-300" : "border-green-600"
      }`;
    }
    return `${base} text-gray-100 hover:text-white hover:bg-white/10 ${
      active ? "border-green-500" : "border-transparent"
    }`;
  };

  return (
    <nav className="bg-neutral-900 sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link
          href="/"
          className={`font-special whitespace-nowrap text-xl xl:text-2xl text-gray-100 hover:text-white px-3 py-1 rounded-lg border-2 ${
            pathname === "/" ? "border-green-500" : "border-transparent"
          }`}
          onClick={() => setOpen(false)}
        >
          A Creative School of Music
        </Link>

        <button
          type="button"
          className="lg:hidden text-gray-100 text-3xl leading-none px-2"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="mobile-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <ul id="mobile-nav" className="lg:hidden px-6 pb-4 space-y-1">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={linkClass(l.href)}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
