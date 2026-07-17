"use client";
import Image from "next/image";
import { specialists } from "@/lib/content";
import { Stagger, StaggerItem } from "@/components/Reveal";
import Reveal from "@/components/Reveal";

export default function Specialists() {
  return (
    <section id="especialistas" className="mx-auto max-w-7xl px-6 py-32">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.3em] text-clay">
          Nuestro equipo
        </p>
        <h2 className="mt-6 max-w-2xl font-serif text-5xl font-light leading-[1.02] text-cocoa md:text-7xl">
          Manos expertas, criterio médico.
        </h2>
      </Reveal>
      <Stagger className="mt-16 grid gap-8 md:grid-cols-3">
        {specialists.map((s) => (
          <StaggerItem key={s.name}>
            <div className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem]">
                <Image
                  src={s.img}
                  alt={s.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-5 font-serif text-2xl text-cocoa">{s.name}</h3>
              <p className="mt-1 text-sm tracking-wide text-cocoa/55">
                {s.role}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
