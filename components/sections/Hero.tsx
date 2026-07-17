"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "@/components/MagneticButton";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-ivory pt-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 md:grid-cols-12 md:gap-6 md:pb-0">
        <div className="md:col-span-6 md:pr-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.4em] text-clay"
          >
            Medicina & Estética Avanzada
          </motion.p>
          <h1 className="mt-6 font-serif text-[14vw] font-light leading-[0.92] text-cocoa md:text-[6.4vw]">
            <motion.span
              initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Tu belleza,
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="block italic text-clay"
            >
              revelada.
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-8 max-w-md text-lg leading-relaxed text-cocoa/70"
          >
            Tratamientos faciales, corporales y antiedad con resultados
            naturales, guiados por especialistas médicos.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-10"
          >
            <MagneticButton
              href="#cta"
              className="bg-cocoa text-ivory hover:bg-clay"
            >
              Reservar valoración gratuita
            </MagneticButton>
          </motion.div>
        </div>

        <div className="md:col-span-6">
          <motion.div
            style={{ y, scale }}
            className="relative aspect-[3/4] overflow-hidden rounded-[2rem] md:aspect-[4/5]"
          >
            <Image
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1400&auto=format&fit=crop"
              alt="Tratamiento facial"
              fill
              priority
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
