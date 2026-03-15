import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProcessSection } from '@/components/ProcessSection';
import { ProductsSection } from '@/components/ProductsSection';
import { StandardSection } from '@/components/StandardSection';

export default function HomePage() {
  return (
    <main className="relative overflow-hidden bg-lab-grid bg-[size:24px_24px]">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-base/20 to-base" />
      <div className="relative">
        <Header />
        <Hero />
        <ProductsSection />
        <StandardSection />
        <ProcessSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
