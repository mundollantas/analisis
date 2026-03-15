'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Product, products } from '@/data/products';

export function ProductsSection() {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const selectedProduct = useMemo(
    () => products.find((product) => product.id === selectedProductId) ?? null,
    [selectedProductId]
  );

  return (
    <section id="productos" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-xs uppercase tracking-luxe text-gold">Portafolio destacado</p>
            <h2 className="text-3xl font-semibold uppercase tracking-[0.08em] text-[#ECDCBE] sm:text-4xl">
              Ocho espacios de presentación
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-softGold/85">
            Arquitectura visual uniforme para productos biomoleculares de alta rotación, incluyendo un
            espacio reservado para expansión futura.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onSelect={() => setSelectedProductId(product.id)} />
          ))}
        </div>
      </div>

      {selectedProduct && !selectedProduct.isPlaceholder ? (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProductId(null)} />
      ) : null}
    </section>
  );
}

function ProductCard({ product, onSelect }: { product: Product; onSelect: () => void }) {
  return (
    <article className="group rounded-sm border gold-divider card-surface p-4 transition duration-300 hover:border-gold/65 hover:shadow-glow">
      <div className="relative mb-4 aspect-[4/3] overflow-hidden rounded-sm border gold-divider bg-black/40">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className={`object-cover object-center transition duration-500 ${product.isPlaceholder ? 'opacity-40 grayscale' : 'group-hover:scale-[1.02]'}`}
        />
      </div>
      <p className="text-[11px] uppercase tracking-[0.2em] text-softGold/70">{product.dosage}</p>
      <h3 className="mt-2 text-lg font-semibold uppercase tracking-[0.09em] text-[#F0E0C3]">{product.name}</h3>
      <p className="mt-2 min-h-12 text-sm leading-relaxed text-softGold/85">{product.descriptor}</p>
      <button
        type="button"
        disabled={product.isPlaceholder}
        onClick={onSelect}
        className="mt-5 text-xs uppercase tracking-[0.2em] text-gold transition hover:text-[#f8ead2] disabled:cursor-not-allowed disabled:text-softGold/50"
      >
        {product.isPlaceholder ? 'Próximamente' : 'Ver ficha'}
      </button>
    </article>
  );
}

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-6 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby={`modal-title-${product.id}`}>
      <div className="max-h-[90vh] w-full max-w-4xl overflow-auto rounded-sm border gold-divider card-surface p-6 shadow-ambient sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <h3 id={`modal-title-${product.id}`} className="text-2xl font-semibold uppercase tracking-[0.08em] text-[#F0E0C3]">
            {product.name}
          </h3>
          <button type="button" onClick={onClose} className="text-xs uppercase tracking-[0.18em] text-softGold transition hover:text-gold">
            Cerrar
          </button>
        </div>
        <div className="grid gap-7 md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm border gold-divider">
            <Image src={product.image} alt={product.name} fill className="object-cover object-center" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-gold">{product.descriptor}</p>
            <ul className="mt-5 space-y-3">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex gap-2 text-sm leading-relaxed text-softGold">
                  <span className="mt-1 text-gold">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 border-t gold-divider pt-5 text-xs leading-relaxed text-softGold/75">
              Esta ficha se presenta con fines exclusivamente informativos y de identidad de portafolio.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
