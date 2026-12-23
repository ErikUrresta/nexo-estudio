'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants';
import Button from '@/components/ui/Button';
import Container from './Container';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-cream/80 backdrop-blur-md border-b border-brand-dark/5">
      <Container className="flex items-center justify-between py-4">
        <a href="#" className="text-brand-purple font-extrabold text-2xl tracking-tight" style={{ fontFamily: 'var(--font-cabinet)' }}>
          nexo <span className="text-brand-lime">estudio</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-brand-dark/70 hover:text-brand-purple transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button href="#contacto" hasArrow>
            Pide tu consulta gratis
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menú"
          className="md:hidden text-brand-dark p-3"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </Container>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 top-[65px] bg-brand-dark z-40 flex flex-col items-center justify-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-semibold text-white hover:text-brand-lime transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button href="#contacto" hasArrow onClick={() => setMobileOpen(false)}>
              Pide tu consulta gratis
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
