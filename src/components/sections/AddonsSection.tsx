'use client';

import { motion } from 'framer-motion';
import { ADDONS } from '@/lib/constants';
import { staggerContainer, fadeUp } from '@/lib/animations';
import SectionHeading from '@/components/ui/SectionHeading';
import Container from '@/components/layout/Container';

export default function AddonsSection() {
  return (
    <section id="servicios" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          badge="Cuando tu negocio crezca"
          title="Servicios adicionales"
          description="Empiezas con el pack de inicio y añades solo lo que necesites. Sin contratos largos."
        />

        <motion.div
          className="mt-14 max-w-3xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="flex flex-col gap-3">
            {ADDONS.map((addon) => (
              <motion.div
                key={addon.title}
                variants={fadeUp}
                className="bg-white rounded-2xl border border-brand-purple/10 p-5 md:p-6 flex flex-col md:flex-row md:items-center gap-3 md:gap-6 shadow-sm hover:border-brand-purple/20 transition-colors"
              >
                <div className="flex-1">
                  <h3 className="text-brand-dark font-bold text-base">{addon.title}</h3>
                  <p className="text-brand-dark/50 text-sm mt-1">{addon.description}</p>
                </div>
                <p className="text-brand-purple font-semibold text-sm whitespace-nowrap">
                  {addon.price}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="text-brand-dark/40 text-xs mt-8 text-center">
            Precios sin IVA
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
