"use client";
import { stats } from "@/lib/content";
import { Stagger, StaggerItem } from "@/components/Reveal";

export default function Validation() {
  return (
    <section
      id="validacion"
      className="border-y border-cocoa/10 bg-bone py-20"
    >
      <Stagger className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 md:grid-cols-4">
        {stats.map((s) => (
          <StaggerItem key={s.label} className="text-center md:text-left">
            <p className="font-serif text-6xl font-light text-cocoa md:text-7xl">
              {s.value}
            </p>
            <p className="mt-3 text-sm tracking-wide text-cocoa/55">
              {s.label}
            </p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
