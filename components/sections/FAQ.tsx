"use client";
import { useState } from "react";
import { faqs } from "@/lib/content";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-4xl px-6 py-32">
      <Reveal>
        <p className="text-xs uppercase tracking-[0.3em] text-clay">
          Preguntas frecuentes
        </p>
        <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] text-cocoa md:text-6xl">
          Todo lo que necesitas saber.
        </h2>
      </Reveal>
      <div className="mt-14 divide-y divide-cocoa/10 border-y border-cocoa/10">
        {faqs.map((f, i) => (
          <div key={f.q}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-7 text-left"
            >
              <span className="font-serif text-2xl font-light text-cocoa">
                {f.q}
              </span>
              <span
                className={`text-2xl text-clay transition-transform ${
                  open === i ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <p className="pb-7 text-lg leading-relaxed text-cocoa/65">
                    {f.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
