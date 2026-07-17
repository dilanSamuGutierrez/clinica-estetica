"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/Reveal";

export default function Consequences() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section ref={ref} className="relative h-[80vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=2000&auto=format&fit=crop"
          alt="Cuidado de la piel"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-cocoa/55" />
      </motion.div>
      <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col justify-center px-6 text-center text-ivory">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-rose">
            El tiempo no espera
          </p>
          <h2 className="mt-6 font-serif text-5xl font-light leading-[1.05] md:text-7xl">
            Posponer tu cuidado hoy es{" "}
            <span className="italic">renunciar a verte bien</span> mañana.
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ivory/80">
            La piel se cuida antes, no después. Cada estación que pasa sin un
            plan es una oportunidad que no vuelve. Empieza con una valoración
            gratuita y sin compromiso.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
