import { brand } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-cocoa/10 bg-bone">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-serif text-5xl text-cocoa">{brand.name}</p>
            <p className="mt-5 max-w-sm leading-relaxed text-cocoa/60">
              {brand.tagline}. Tu belleza, revelada con precisión médica y una
              estética de resultados naturales.
            </p>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-clay">
              Clínica
            </p>
            <ul className="space-y-2 text-cocoa/65">
              <li>{brand.address}</li>
              <li>{brand.hours}</li>
              <li>{brand.phone}</li>
              <li>{brand.email}</li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-clay">
              Navega
            </p>
            <ul className="space-y-2 text-cocoa/65">
              <li>
                <a href="#solucion" className="hover:text-cocoa">
                  Tratamientos
                </a>
              </li>
              <li>
                <a href="#resultados" className="hover:text-cocoa">
                  Resultados
                </a>
              </li>
              <li>
                <a href="#especialistas" className="hover:text-cocoa">
                  Equipo médico
                </a>
              </li>
              <li>
                <a href="#cta" className="hover:text-cocoa">
                  Reservar
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cocoa/10 pt-8 text-sm text-cocoa/40 md:flex-row">
          <p>
            © {new Date().getFullYear()} {brand.name}. Todos los derechos
            reservados.
          </p>
          <p>
            Diseñado por <span className="text-cocoa/70">DILNIC STUDIO</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
