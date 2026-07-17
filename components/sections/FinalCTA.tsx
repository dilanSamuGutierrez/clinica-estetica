"use client";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import { brand } from "@/lib/content";

export default function FinalCTA() {
  const [sent, setSent] = useState(false);
  return (
    <section id="cta" className="bg-ivory py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.3em] text-clay">
            Reserva tu cita
          </p>
          <h2 className="mt-6 font-serif text-5xl font-light leading-[1.02] text-cocoa md:text-7xl">
            Agenda tu valoración gratuita.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-cocoa/65">
            Déjanos tus datos y nuestro equipo te contactará para encontrar el
            mejor momento para ti.
          </p>
        </Reveal>

        {sent ? (
          <p className="mx-auto mt-12 max-w-md rounded-[1.5rem] bg-bone px-8 py-10 font-serif text-2xl italic text-cocoa">
            Gracias. Te contactaremos muy pronto para confirmar tu cita.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mx-auto mt-12 grid max-w-xl gap-4 text-left"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <input
                required
                placeholder="Nombre"
                className="rounded-full border border-cocoa/20 bg-transparent px-6 py-4 text-cocoa outline-none placeholder:text-cocoa/40 focus:border-clay"
              />
              <input
                required
                type="tel"
                placeholder="Teléfono"
                className="rounded-full border border-cocoa/20 bg-transparent px-6 py-4 text-cocoa outline-none placeholder:text-cocoa/40 focus:border-clay"
              />
            </div>
            <input
              required
              type="email"
              placeholder="Email"
              className="rounded-full border border-cocoa/20 bg-transparent px-6 py-4 text-cocoa outline-none placeholder:text-cocoa/40 focus:border-clay"
            />
            <select
              className="rounded-full border border-cocoa/20 bg-transparent px-6 py-4 text-cocoa outline-none focus:border-clay"
              defaultValue=""
            >
              <option value="" disabled>
                Tratamiento de interés
              </option>
              <option>Rejuvenecimiento facial</option>
              <option>Tratamiento corporal</option>
              <option>Medicina antiedad</option>
              <option>No estoy seguro/a</option>
            </select>
            <button
              type="submit"
              className="rounded-full bg-cocoa py-4 text-sm uppercase tracking-widest text-ivory transition-colors hover:bg-clay"
            >
              Solicitar valoración gratuita
            </button>
            <p className="text-center text-xs text-cocoa/50">
              O escríbenos por WhatsApp · {brand.phone}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
