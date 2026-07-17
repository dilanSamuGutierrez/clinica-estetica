"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { beforeAfter } from "@/lib/content";
import Reveal from "@/components/Reveal";

function Slider({
  before,
  after,
  label
}: {
  before: string;
  after: string;
  label: string;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div>
      <div className="relative aspect-[4/5] select-none overflow-hidden rounded-[1.5rem]">
        <Image src={after} alt={`${label} después`} fill className="object-cover" />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${pos}%` }}
        >
          <Image
            src={before}
            alt={`${label} antes`}
            fill
            className="object-cover"
            style={{ width: "100%" }}
          />
          <span className="absolute left-4 top-4 rounded-full bg-cocoa/80 px-3 py-1 text-xs uppercase tracking-wider text-ivory">
            Antes
          </span>
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-clay/90 px-3 py-1 text-xs uppercase tracking-wider text-ivory">
          Después
        </span>
        <div
          className="absolute inset-y-0 w-0.5 bg-ivory"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ivory px-2 py-3 text-cocoa shadow">
            ↔
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Comparar ${label}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-4 text-center font-serif text-xl italic text-cocoa">
        {label}
      </p>
    </div>
  );
}

export default function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="resultados" ref={ref} className="bg-ivory py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-clay">
            Antes & Después
          </p>
          <h2 className="mt-6 max-w-2xl font-serif text-5xl font-light leading-[1.02] text-cocoa md:text-7xl">
            Resultados que hablan por sí solos.
          </h2>
          <p className="mt-5 max-w-md text-cocoa/60">
            Desliza para comparar. Casos reales realizados en nuestra clínica.
          </p>
        </Reveal>
        <motion.div
          style={{ y }}
          className="mt-16 grid gap-12 md:grid-cols-2"
        >
          {beforeAfter.map((b) => (
            <Slider key={b.label} {...b} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
