const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Productos', href: '#productos' },
  { label: 'Estándar', href: '#estandar' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Contacto', href: '#contacto' }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b gold-divider bg-base/70 backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between gap-6">
        <div className="flex h-11 w-28 items-center justify-center border gold-divider text-xs font-semibold tracking-[0.35em] text-gold">
          LOGO
        </div>
        <nav aria-label="Navegación principal">
          <ul className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-softGold sm:gap-6">
            {navItems.map((item) => (
              <li key={item.label}>
                <a className="transition-colors hover:text-gold" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
