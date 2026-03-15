export function StandardSection() {
  return (
    <section id="estandar" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="rounded-sm border gold-divider card-surface p-8 sm:p-12">
          <p className="mb-4 text-xs uppercase tracking-luxe text-gold">Estándar institucional</p>
          <h2 className="max-w-3xl text-3xl font-semibold uppercase tracking-[0.08em] text-[#ECDCBE] sm:text-4xl">
            Filosofía de precisión visual y coherencia científica
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Precisión',
                text: 'Estructura tipográfica controlada, jerarquías limpias y superficies técnicas para una lectura rigurosa.'
              },
              {
                title: 'Coherencia',
                text: 'Sistema visual homogéneo entre fichas, navegación y narrativa institucional, sin desviaciones estéticas.'
              },
              {
                title: 'Identidad avanzada',
                text: 'Presentación discreta de perfil premium, inspirada en laboratorios privados y entornos de formulación europea.'
              }
            ].map((item) => (
              <article key={item.title} className="border gold-divider bg-black/20 p-5">
                <h3 className="text-sm uppercase tracking-[0.2em] text-gold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-softGold/90">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
