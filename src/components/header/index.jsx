"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav className="flex gap-6">
      <Link
        href="/"
        className={`hover:text-slate-300 transition ${isActive("/") ? "font-bold underline" : ""}`}
      >
        Forside
      </Link>
      <Link
        href="/blog"
        className={`hover:text-slate-300 transition ${isActive("/blog") ? "font-bold underline" : ""}`}
      >
        Blog
      </Link>
      <Link
        href="/events"
        className={`hover:text-slate-300 transition ${isActive("/events") ? "font-bold underline" : ""}`}
      >
        Events
      </Link>
      <Link
        href="/new-event"
        className={`hover:text-slate-300 transition ${isActive("/new-event") ? "font-bold underline" : ""}`}
      >
        Ny Event
      </Link>
      <Link
        href="/secret"
        className={`hover:text-slate-300 transition ${isActive("/secret") ? "font-bold underline" : ""}`}
      >
        Secret
      </Link>
      <Link
        href="/login"
        className={`hover:text-slate-300 transition ${isActive("/login") ? "font-bold underline" : ""}`}
      >
        Login
      </Link>
    </nav>
  );
}
