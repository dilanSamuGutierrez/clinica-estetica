# LUMIÈRE — Clínica de Estética Avanzada

Prototipo web · estilo **Editorial Premium**. Construido por DILNIC STUDIO.

## Stack
Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · GSAP + ScrollTrigger · Lenis Smooth Scroll.

## Cómo ejecutar
```bash
npm install
npm run dev
```
Abre http://localhost:3000

Build de producción:
```bash
npm run build && npm start
```

## Animaciones implementadas
Scroll reveal, stagger, fade, blur reveal, scale, parallax (hero, antes/después, consecuencias),
magnetic buttons, sticky navbar, infinite marquee, image zoom (hover), motion values, layered depth,
scroll progress bar, hover interactions, slider antes/después interactivo, page transitions vía Lenis.

## Secciones
Hero editorial · Validación (stats) · Problema · Solución (tratamientos, layout asimétrico) ·
Antes & Después (slider interactivo) · Oferta (valoración gratuita) · Especialistas ·
Testimonios · Consecuencias de no actuar · FAQ · CTA final (formulario con tratamiento).

Extras de nicho: antes/después, procedimientos, especialistas, testimonios, agenda de valoración, WhatsApp.
Incluye botón flotante de WhatsApp, Back to Top, navbar fija y footer completo. Responsive mobile-first.

> Las imágenes se sirven desde Unsplash (configurado en `next.config.mjs`). Requiere conexión a internet en dev.
