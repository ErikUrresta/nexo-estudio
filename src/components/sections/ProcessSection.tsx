'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Camera, Monitor, Rocket } from 'lucide-react';
import { fadeUp, staggerContainer } from '@/lib/animations';
import { PROCESS_STEPS } from '@/lib/constants';
import Container from '@/components/layout/Container';
import SectionHeading from '@/components/ui/SectionHeading';

const iconMap = {
  MessageCircle,
  Camera,
  Monitor,
  Rocket,
} as const;

export default function ProcessSection() {
  return (
    <section id="proceso" className="bg-brand-cream py-20 md:py-28">
      <Container>
        <SectionHeading
          badge="Sin líos"
          title="Tú abres la puerta. Nosotros hacemos el resto."
          description="De la primera llamada a tu web funcionando: 10 días."
        />

        <motion.div
          className="mt-16 relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          {/* Connecting line - desktop */}
          <div className="hidden lg:block absolute top-16 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-0.5 bg-brand-purple/20" />

          {/* Connecting line - mobile */}
          <div className="lg:hidden absolute top-0 bottom-0 left-8 w-0.5 bg-brand-purple/20" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-6">
            {PROCESS_STEPS.map((step) => {
              const Icon = iconMap[step.icon];

              return (
                <motion.div
                  key={step.number}
                  variants={fadeUp}
                  className="relative flex lg:flex-col items-start lg:items-center gap-6 lg:gap-4 text-left lg:text-center pl-16 lg:pl-0"
                >
                  {/* Number + Icon circle */}
                  <div className="absolute left-0 lg:relative flex-shrink-0 w-16 h-16 rounded-full bg-brand-purple flex items-center justify-center text-white shadow-lg">
                    <Icon className="w-7 h-7" />
                  </div>

                  <div>
                    <span className="text-xs font-bold text-brand-purple/60 uppercase tracking-widest">
                      {step.day}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-brand-dark">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-brand-dark/70 leading-relaxed max-w-xs lg:mx-auto">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
