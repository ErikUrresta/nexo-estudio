'use client';

import { motion } from 'framer-motion';
import { SOCIAL_PROOF } from '@/lib/constants';
import { staggerContainer, scaleIn } from '@/lib/animations';
import SectionHeading from '@/components/ui/SectionHeading';
import Container from '@/components/layout/Container';

export default function TestimonialsSection() {
  return (
    <section id="resultados" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          badge="Lo que dicen nuestros clientes"
          title="Resultados reales"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {SOCIAL_PROOF.map((item) => (
            <motion.div
              key={item.name}
              variants={scaleIn}
              className="bg-white rounded-3xl p-8 flex flex-col"
            >
              <p className="text-brand-dark/80 text-base leading-relaxed italic flex-1">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="mt-6">
                <span className="inline-block bg-brand-lime/20 text-brand-dark font-semibold text-sm px-3 py-1 rounded-full">
                  {item.result}
                </span>
              </div>

              <div className="mt-4 pt-4 border-t border-brand-dark/10">
                <p className="text-brand-dark/50 text-sm">
                  — {item.name}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
