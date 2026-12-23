'use client';

import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { fadeUp } from '@/lib/animations';
import Button from '@/components/ui/Button';
import Container from '@/components/layout/Container';

export default function GuaranteeSection() {
  return (
    <section className="py-16 md:py-20">
      <Container>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp}
          className="bg-brand-lime rounded-3xl px-8 py-14 md:px-16 md:py-16 flex flex-col items-center text-center"
        >
          <span className="bg-brand-dark/10 text-brand-dark rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest">
            Sin riesgo
          </span>

          <ShieldCheck className="w-14 h-14 text-brand-dark mt-6" />

          <h2
            className="mt-4 text-3xl md:text-4xl font-extrabold text-brand-dark"
            style={{ fontFamily: 'var(--font-cabinet)' }}
          >
            Si no te convence, te devolvemos el dinero
          </h2>

          <p className="mt-4 text-lg text-brand-dark/80 max-w-xl leading-relaxed">
            Tienes 30 días para probar tu web. Si no es lo que esperabas,
            te devolvemos hasta el último céntimo. Así de simple.
          </p>

          <div className="mt-8">
            <Button href="#contacto" hasArrow>
              Quiero mi web — Consulta gratis
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
