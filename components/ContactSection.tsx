export function ContactSection() {
  return (
    <section id="contacto" className="py-20 sm:py-24">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-sm border gold-divider card-surface p-8 sm:p-10">
          <p className="mb-3 text-xs uppercase tracking-luxe text-gold">Contacto</p>
          <h2 className="text-3xl font-semibold uppercase tracking-[0.08em] text-[#ECDCBE] sm:text-4xl">
            Solicitud de información
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-softGold/85">
            Canal reservado para consultas institucionales y revisión de presentación de catálogo.
          </p>
          <div className="mt-8 border-t gold-divider pt-6 text-sm leading-relaxed text-softGold/90">
            <p>Dirección institucional (placeholder)</p>
            <p className="mt-2">+00 000 000 000</p>
            <p className="mt-2">contacto@laboratorio-privado.com</p>
          </div>
        </div>

        <form className="rounded-sm border gold-divider card-surface p-8 sm:p-10" aria-label="Formulario de contacto">
          <div className="grid gap-5">
            <label className="grid gap-2 text-xs uppercase tracking-[0.18em] text-softGold/85">
              Nombre
              <input
                type="text"
                className="h-11 border gold-divider bg-black/20 px-3 text-sm text-[#f4e7d0] outline-none transition focus:border-gold"
                placeholder="Nombre completo"
              />
            </label>
            <label className="grid gap-2 text-xs uppercase tracking-[0.18em] text-softGold/85">
              Correo
              <input
                type="email"
                className="h-11 border gold-divider bg-black/20 px-3 text-sm text-[#f4e7d0] outline-none transition focus:border-gold"
                placeholder="correo@ejemplo.com"
              />
            </label>
            <label className="grid gap-2 text-xs uppercase tracking-[0.18em] text-softGold/85">
              Mensaje
              <textarea
                className="min-h-36 border gold-divider bg-black/20 px-3 py-3 text-sm text-[#f4e7d0] outline-none transition focus:border-gold"
                placeholder="Detalle su solicitud"
              />
            </label>
            <button
              type="submit"
              className="mt-2 h-11 border border-gold bg-gold/10 text-xs uppercase tracking-[0.2em] text-[#F4E6CF] transition hover:bg-gold/20"
            >
              Enviar solicitud
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
