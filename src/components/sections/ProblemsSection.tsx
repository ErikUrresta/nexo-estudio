'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PROBLEMS_SOLUTIONS } from '@/lib/constants';
import { fadeUp, staggerContainer } from '@/lib/animations';
import Container from '@/components/layout/Container';
import SectionHeading from '@/components/ui/SectionHeading';

export default function ProblemsSection() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <SectionHeading
          badge="Por qué ahora"
          title="Tus clientes te buscan en Google antes de llamarte"
        />

        {/* Big stat */}
        <motion.div
          className="mt-14 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p
            className="text-brand-purple font-extrabold text-7xl md:text-8xl"
            style={{ fontFamily: 'var(--font-cabinet)' }}
          >
            37%
          </p>
          <p className="text-brand-dark/70 text-lg max-w-2xl mx-auto mt-4 leading-relaxed">
            Solo el 37% de las microempresas en España tiene página web.
            Quien la tiene, se queda con los clientes que buscan en internet.
          </p>
          <p className="text-brand-dark/40 text-xs mt-3">
            Fuente: INE, Encuesta TIC en empresas 2024-2025
          </p>
        </motion.div>

        {/* Problem / Solution table */}
        <motion.div
          className="mt-16 max-w-4xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Headers */}
          <div className="grid grid-cols-[1fr_auto_1fr] gap-4 mb-6 px-4">
            <p className="text-xs font-bold text-brand-dark/40 uppercase tracking-widest">Hoy</p>
            <div className="w-6" />
            <p className="text-xs font-bold text-brand-purple uppercase tracking-widest">Con nosotros</p>
          </div>

          {/* Rows */}
          <div className="flex flex-col gap-4">
            {PROBLEMS_SOLUTIONS.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="bg-white rounded-2xl border border-brand-purple/10 p-5 md:p-6 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center shadow-sm"
              >
                <p className="text-brand-dark/50 text-sm leading-relaxed">
                  {item.problem}
                </p>
                <div className="hidden md:flex items-center justify-center">
                  <ArrowRight className="w-5 h-5 text-brand-purple" />
                </div>
                <div className="md:hidden flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-brand-purple" />
                </div>
                <p className="text-brand-dark font-medium text-sm leading-relaxed">
                  {item.solution}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
