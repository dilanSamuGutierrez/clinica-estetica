"use client";
import { useEffect, useState } from "react";
import { brand } from "@/lib/content";

const links = [
  { label: "Tratamientos", href: "#solucion" },
  { label: "Resultados", href: "#resultados" },
  { label: "Equipo", href: "#especialistas" },
  { label: "Galería", href: "#galeria" },
  { label: "FAQ", href: "#faq" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[65] transition-all duration-500 ${
        scrolled
          ? "border-b border-cocoa/10 bg-ivory/85 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a
          href="#hero"
          className="font-serif text-2xl tracking-tight text-cocoa"
        >
          {brand.name}
        </a>
        <ul className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm tracking-wide text-cocoa/70 transition-colors hover:text-clay"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#cta"
          className="hidden rounded-full border border-cocoa px-6 py-2.5 text-sm tracking-wide text-cocoa transition-colors hover:bg-cocoa hover:text-ivory md:inline-block"
        >
          Reservar valoración
        </a>
        <button
          aria-label="Menú"
          onClick={() => setOpen((v) => !v)}
          className="flex flex-col gap-1.5 md:hidden"
        >
          <span
            className={`h-px w-7 bg-cocoa transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-px w-7 bg-cocoa transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-px w-7 bg-cocoa transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>
      {open && (
        <div className="border-t border-cocoa/10 bg-ivory px-6 py-8 md:hidden">
          <ul className="flex flex-col gap-5">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block font-serif text-2xl text-cocoa"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#cta"
                onClick={() => setOpen(false)}
                className="mt-2 inline-block rounded-full bg-cocoa px-6 py-3 text-sm tracking-wide text-ivory"
              >
                Reservar valoración
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
