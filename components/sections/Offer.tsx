"use client";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import MagneticButton from "@/components/MagneticButton";

export default function Offer() {
  return (
    <section id="oferta" className="relative overflow-hidden bg-cocoa py-32 text-ivory">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-rose">
            La invitación
          </p>
          <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] md:text-7xl">
            Primera valoración, <span className="italic text-rose">gratuita.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ivory/70">
            Una consulta médica completa donde estudiamos tu piel, escuchamos
            tus objetivos y diseñamos un plan personalizado. Sin compromiso.
          </p>
          <ul className="mt-8 space-y-3 text-ivory/80">
            {[
              "Diagnóstico facial profesional",
              "Plan de tratamiento a medida",
              "Presupuesto cerrado y transparente",
              "Opciones de financiación"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="text-rose">—</span>
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <MagneticButton
              href="#cta"
              className="bg-ivory text-cocoa hover:bg-rose hover:text-ivory"
            >
              Reservar mi valoración
            </MagneticButton>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1200&auto=format&fit=crop"
              alt="Consulta estética"
              fill
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
