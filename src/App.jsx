import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { MobileMenu } from './components/MobileMenu';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { PressShowcase } from './components/PressShowcase';
import { MenuSection } from './components/MenuSection';
import { TrayBuilder } from './components/TrayBuilder';
import { LocationsSection } from './components/LocationsSection';
import { GuestsSection } from './components/GuestsSection';
import { FaqSection } from './components/FaqSection';
import { OrderCta } from './components/OrderCta';
import { Footer } from './components/Footer';
import { LegalPage } from './pages/LegalPage';
import { OrderPage } from './pages/OrderPage';
import { CartProvider } from './context/CartContext';

function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <main>
      <Hero />
      <Marquee />
      <PressShowcase />
      <MenuSection />
      <TrayBuilder />
      <LocationsSection />
      <GuestsSection />
      <FaqSection />
      <OrderCta />
    </main>
  );
}

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BrowserRouter>
          <Navbar
            isMobileOpen={isMobileMenuOpen}
            onToggleMobile={() => setIsMobileMenuOpen((open) => !open)}
          />
          <MobileMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/legal/privacy" element={<LegalPage type="privacy" />} />
            <Route path="/legal/terms" element={<LegalPage type="terms" />} />
            <Route path="/legal/imprint" element={<LegalPage type="imprint" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <Footer />
        </BrowserRouter>
      </CartProvider>
    </MotionConfig>
  );
}
