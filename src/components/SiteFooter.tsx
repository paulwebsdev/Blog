"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/about", label: "About" },
  { href: "/category/technology", label: "Technology" },
  { href: "/category/artificial-intelligence", label: "AI" },
  { href: "/category/business-money", label: "Business" },
  { href: "/category/education-careers", label: "Careers" },
  { href: "/editorial-policy", label: "Editorial policy" },
  { href: "/corrections", label: "Corrections" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/contact", label: "Contact" },
];

export default function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="border-t border-slate-200 bg-white py-9">
      <div className="container">
        <div className="flex flex-col items-center gap-5 text-center">
          <Link href="/" className="text-xl font-black tracking-tight text-slate-900">
            Paul<span className="text-[#635bff]">Nova</span>
          </Link>
          <p className="text-xs text-slate-500">Technology. Intelligence. Opportunities.</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-slate-500">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-[#635bff]">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-1 text-xs text-slate-500">
            <p>Created and owned by PaulNova.</p>
            <p>© {new Date().getFullYear()} PaulNova. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
