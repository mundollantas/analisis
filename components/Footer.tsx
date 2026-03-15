const navItems = ['Inicio', 'Productos', 'Estándar', 'Proceso', 'Contacto'];

export function Footer() {
  return (
    <footer className="border-t gold-divider py-10">
      <div className="section-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex h-11 w-28 items-center justify-center border gold-divider text-xs font-semibold tracking-[0.35em] text-gold">
          LOGO
        </div>
        <ul className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.18em] text-softGold/85">
          {navItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="section-shell mt-6 text-xs leading-relaxed text-softGold/65">
        Presentación informativa de identidad visual y catálogo biomolecular. No constituye recomendación
        médica ni sustituto de criterio clínico profesional.
      </div>
    </footer>
  );
}
