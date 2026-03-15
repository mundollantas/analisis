const steps = [
  {
    name: 'Exploración',
    detail: 'Análisis inicial del interés y del marco de presentación requerido.'
  },
  {
    name: 'Selección',
    detail: 'Curaduría de referencias del catálogo con nomenclatura y enfoque técnico homogéneo.'
  },
  {
    name: 'Presentación',
    detail: 'Entrega visual y documental en formato sobrio, legible y de estándar institucional.'
  },
  {
    name: 'Seguimiento',
    detail: 'Actualización controlada de fichas, activos y consistencia editorial del portafolio.'
  }
];

export function ProcessSection() {
  return (
    <section id="proceso" className="py-20 sm:py-24">
      <div className="section-shell">
        <p className="mb-3 text-xs uppercase tracking-luxe text-gold">Proceso</p>
        <h2 className="text-3xl font-semibold uppercase tracking-[0.08em] text-[#ECDCBE] sm:text-4xl">
          Secuencia privada de trabajo
        </h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step.name} className="rounded-sm border gold-divider card-surface p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-softGold/65">0{index + 1}</p>
              <h3 className="mt-2 text-lg uppercase tracking-[0.08em] text-gold">{step.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-softGold/90">{step.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
