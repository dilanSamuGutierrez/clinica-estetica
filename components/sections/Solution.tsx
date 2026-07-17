"use client";
import Image from "next/image";
import { procedures } from "@/lib/content";
import Reveal from "@/components/Reveal";

export default function Solution() {
  return (
    <section id="solucion" className="bg-bone py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-clay">
            Nuestra solución · Tratamientos
          </p>
          <h2 className="mt-6 max-w-3xl font-serif text-5xl font-light leading-[1.02] text-cocoa md:text-7xl">
            Un protocolo a medida, con criterio médico.
          </h2>
        </Reveal>

        <div className="mt-20 space-y-24">
          {procedures.map((p, i) => (
            <div
              key={p.name}
              className={`grid items-center gap-10 md:grid-cols-2 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <div className="group relative aspect-[5/4] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={p.img}
                    alt={p.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <span className="editorial-num text-5xl text-clay/40">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-serif text-4xl font-light text-cocoa md:text-5xl">
                  {p.name}
                </h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-cocoa/70">
                  {p.desc}
                </p>
                <a
                  href="#cta"
                  className="mt-7 inline-block border-b border-cocoa pb-1 text-sm uppercase tracking-widest text-cocoa transition-colors hover:border-clay hover:text-clay"
                >
                  Más información
                </a>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
