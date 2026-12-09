'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { TEAM_MEMBERS, WHY_US } from '@/lib/constants';
import { fadeUp, staggerContainer, slideFromLeft, slideFromRight } from '@/lib/animations';
import SectionHeading from '@/components/ui/SectionHeading';
import Container from '@/components/layout/Container';

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          badge="Quiénes somos"
          title="Un equipo pequeño, con 10 años de experiencia"
        />

        {/* Team members */}
        <motion.div
          className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {TEAM_MEMBERS.map((member) => (
            <motion.div
              key={member.name}
              variants={fadeUp}
              className="bg-white rounded-3xl p-8 border border-brand-purple/10 shadow-sm text-center"
            >
              <div className="w-20 h-20 rounded-full bg-brand-purple/10 flex items-center justify-center mx-auto">
                <span
                  className="text-brand-purple font-extrabold text-2xl"
                  style={{ fontFamily: 'var(--font-cabinet)' }}
                >
                  {member.initials}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-brand-dark">{member.name}</h3>
              <p className="text-brand-purple text-sm font-semibold mt-1">{member.role}</p>
              <p className="text-brand-dark/60 text-sm mt-4 leading-relaxed">{member.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Why work with us */}
        <motion.div
          className="mt-16 max-w-2xl mx-auto"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h3
            className="text-xl md:text-2xl font-bold text-brand-dark text-center"
            style={{ fontFamily: 'var(--font-cabinet)' }}
          >
            Por qué trabajar con nosotros
          </h3>
          <ul className="mt-8 space-y-4">
            {WHY_US.map((reason) => (
              <li key={reason} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-lime flex-shrink-0 mt-0.5" />
                <span className="text-brand-dark/80 font-medium">{reason}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}
