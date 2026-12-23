'use client';

import Image from 'next/image';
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
              <div className="w-20 h-20 rounded-full bg-brand-purple/10 flex items-center justify-center mx-auto overflow-hidden">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span
                    className="text-brand-purple font-extrabold text-2xl"
                    style={{ fontFamily: 'var(--font-cabinet)' }}
                  >
                    {member.initials}
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-xl font-bold text-brand-dark">{member.name}</h3>
              <p className="text-brand-purple text-sm font-semibold mt-1">{member.role}</p>
              <p className="text-brand-dark/60 text-sm mt-4 leading-relaxed">{member.description}</p>
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn de ${member.name}`}
                  className="mt-5 inline-flex items-center gap-2 text-brand-dark/40 hover:text-[#0A66C2] transition-colors duration-300 text-sm"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span className="font-medium">LinkedIn</span>
                </a>
              )}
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
