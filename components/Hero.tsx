import Image from 'next/image';

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden py-20 sm:py-24">
      <div className="section-shell grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <p className="mb-5 text-xs uppercase tracking-luxe text-gold">Catálogo de formulación avanzada</p>
          <h1 className="max-w-3xl text-4xl font-semibold uppercase tracking-[0.06em] text-[#EFE0C5] sm:text-5xl lg:text-6xl">
            Precisión biomolecular con estética de laboratorio privado
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-softGold/90 sm:text-lg">
            Presentación clínica sobria para una línea de referencia en formulación de grado laboratorio.
            Cada pieza visual comunica consistencia técnica, control de identidad y discreción institucional.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#productos"
              className="border border-gold bg-gold/10 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#f3e7d2] transition hover:bg-gold/20"
            >
              Ver productos
            </a>
            <a
              href="#contacto"
              className="border gold-divider px-6 py-3 text-xs uppercase tracking-[0.2em] text-softGold transition hover:border-gold hover:text-gold"
            >
              Solicitar información
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-ambient-radial" />
          <div className="relative overflow-hidden rounded-sm border gold-divider card-surface p-4 shadow-ambient">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative aspect-[5/7] overflow-hidden rounded-sm border gold-divider">
                <Image
                  src="/products/retatrutide.svg"
                  alt="RETATRUTIDE"
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>
              <div className="space-y-4">
                <div className="relative aspect-[5/7] overflow-hidden rounded-sm border gold-divider">
                  <Image src="/products/mots-c.svg" alt="MOTS-C" fill className="object-cover object-center" />
                </div>
                <div className="relative aspect-[5/7] overflow-hidden rounded-sm border gold-divider">
                  <Image src="/products/nad-plus.svg" alt="NAD+" fill className="object-cover object-center" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
