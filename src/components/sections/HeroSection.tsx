'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { fadeUp } from '@/lib/animations';
import Button from '@/components/ui/Button';
import Sparkle from '@/components/decorative/Sparkle';
import Container from '@/components/layout/Container';

export default function HeroSection() {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div
            className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.15 } },
            }}
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 bg-brand-purple/10 text-brand-purple rounded-full px-4 py-1.5 text-xs font-semibold"
            >
              <span aria-hidden="true">&#9889;</span>
              <span>Solo aceptamos 5 proyectos nuevos al mes</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] text-brand-dark"
              style={{ fontFamily: 'var(--font-cabinet)' }}
            >
              Tu competencia ya sale en Google.{' '}
              <span className="text-brand-purple relative">
                Tú no.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8C50 2 150 2 198 8"
                    stroke="#B7D94A"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg md:text-xl text-brand-dark/80 max-w-lg leading-relaxed"
            >
              Te hacemos la web, vamos a tu local a hacerte fotos profesionales
              y te montamos todo para que te encuentren en Google.
              490&nbsp;&euro;&nbsp;+&nbsp;IVA. En 10 días la tienes.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-10">
              <Button href="#contacto" hasArrow size="lg">
                Quiero mi web — Consulta gratis
              </Button>
              <Button href="#pack" variant="secondary" size="lg">
                Qué incluye el pack
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-brand-dark/70"
            >
              <span>&#10003; Pago único, sin permanencia</span>
              <span>&#10003; La web es tuya</span>
              <span>&#10003; Lista en 10 días</span>
            </motion.div>
          </motion.div>

          <motion.div
            className="flex-1 relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' as const }}
            aria-hidden="true"
          >
            <div className="relative">
              <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-3xl bg-brand-purple overflow-hidden flex items-center justify-center shadow-2xl">
                {/* Browser mockup showing real portfolio work */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 w-[260px] md:w-[340px]">
                  <div className="bg-brand-dark rounded-xl overflow-hidden">
                    <div className="flex gap-1.5 px-3 py-2">
                      <div className="w-2 h-2 rounded-full bg-red-400" />
                      <div className="w-2 h-2 rounded-full bg-yellow-400" />
                      <div className="w-2 h-2 rounded-full bg-green-400" />
                    </div>
                    <Image
                      src="/images/portfolio-interzoo.jpg"
                      alt="Ejemplo de web para negocio local"
                      width={340}
                      height={200}
                      className="w-full h-auto"
                      priority
                    />
                  </div>
                </div>
              </div>
              <Sparkle size={32} className="absolute -top-4 -right-4 animate-sparkle" />
              <Sparkle size={20} className="absolute bottom-8 -left-8 animate-sparkle" color="#6545A5" />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
