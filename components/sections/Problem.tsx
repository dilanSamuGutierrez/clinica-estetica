"use client";
import Reveal from "@/components/Reveal";

export default function Problem() {
  return (
    <section id="problema" className="mx-auto max-w-7xl px-6 py-32">
      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-clay">
              El dilema
            </p>
            <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] text-cocoa md:text-6xl">
              Demasiadas <span className="italic text-clay">promesas</span>, pocos
              resultados reales.
            </h2>
          </Reveal>
        </div>
        <div className="space-y-10 md:col-span-6 md:col-start-7 md:pt-4">
          {[
            "Tratamientos genéricos que ignoran tu rostro y tu historia.",
            "Resultados artificiales que se notan a kilómetros.",
            "Promesas de marketing sin criterio médico detrás.",
            "Falta de seguimiento: te tratan una vez y desaparecen."
          ].map((p, i) => (
            <Reveal key={p} delay={i * 0.08}>
              <div className="flex items-baseline gap-6 border-b border-cocoa/10 pb-6">
                <span className="editorial-num text-2xl text-clay">
                  0{i + 1}
                </span>
                <p className="text-xl leading-relaxed text-cocoa/75">{p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
