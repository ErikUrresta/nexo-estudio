'use client';

import { motion } from 'framer-motion';
import { fadeUp } from '@/lib/animations';
import Button from '@/components/ui/Button';
import Sparkle from '@/components/decorative/Sparkle';
import Container from '@/components/layout/Container';

export default function CtaSection() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <motion.div
          className="bg-brand-purple rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Decorative sparkles */}
          <Sparkle size={32} className="absolute top-8 left-12 animate-sparkle" color="#fff" />
          <Sparkle size={24} className="absolute top-16 right-16 animate-sparkle delay-300" color="#B7D94A" />
          <Sparkle size={18} className="absolute bottom-12 left-1/4 animate-sparkle delay-500" color="#fff" />
          <Sparkle size={28} className="absolute bottom-16 right-12 animate-sparkle delay-700" color="#B7D94A" />

          <div className="relative z-10">
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight max-w-3xl mx-auto"
              style={{ fontFamily: 'var(--font-cabinet)' }}
            >
              Reserva 15 minutos y te enseñamos cómo quedaría tu web
            </h2>
            <p className="text-white/80 text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
              490 &euro; + IVA &middot; Pago único &middot; Sin permanencia &middot; Lista en 10 días
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              <Button href="#contacto" hasArrow size="lg">
                Quiero mi web — Consulta gratis
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
