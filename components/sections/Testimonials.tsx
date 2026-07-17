"use client";
import Marquee from "@/components/Marquee";
import { Stagger, StaggerItem } from "@/components/Reveal";

const reviews = [
  {
    name: "Marta L.",
    text: "Resultados sutiles y elegantes. Nadie nota que me he tratado, solo que se me ve descansada.",
    role: "Rejuvenecimiento facial"
  },
  {
    name: "Cristina P.",
    text: "El trato y la profesionalidad son de otro nivel. Por fin una clínica con criterio médico real.",
    role: "Medicina antiedad"
  },
  {
    name: "Lucía F.",
    text: "Me explicaron todo con calma y honestidad. Me sentí cuidada en cada paso.",
    role: "Tratamiento corporal"
  }
];

export default function Testimonials() {
  return (
    <section className="bg-bone py-32">
      <Marquee
        items={["Naturalidad", "Confianza", "Resultados", "Elegancia"]}
        className="text-cocoa/15"
      />
      <div className="mx-auto mt-16 max-w-7xl px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-clay">
          Validación · Pacientes
        </p>
        <Stagger className="mt-10 grid gap-8 md:grid-cols-3">
          {reviews.map((r) => (
            <StaggerItem key={r.name}>
              <figure className="h-full rounded-[1.5rem] border border-cocoa/10 bg-ivory p-9">
                <div className="text-clay">★★★★★</div>
                <blockquote className="mt-5 font-serif text-xl font-light leading-relaxed text-cocoa">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-7">
                  <p className="text-lg text-cocoa">{r.name}</p>
                  <p className="text-sm text-cocoa/50">{r.role}</p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
