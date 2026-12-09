'use client';

import { motion } from 'framer-motion';
import { fadeUp } from '@/lib/animations';
import Button from '@/components/ui/Button';
import Blob from '@/components/decorative/Blob';
import Sparkle from '@/components/decorative/Sparkle';
import Container from '@/components/layout/Container';

export default function HeroSection() {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      <div className="absolute top-10 right-0 hidden md:block animate-float-slow opacity-50" aria-hidden="true">
        <Blob color="#B8A5D5" size={500} />
      </div>
      <div className="absolute bottom-0 left-[-100px] hidden lg:block animate-float opacity-30" aria-hidden="true">
        <Blob color="#B7D94A" size={300} />
      </div>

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
              <span aria-hidden="true">⚡</span>
              <span>Solo aceptamos 5 proyectos nuevos al mes</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] text-brand-dark"
              style={{ fontFamily: 'var(--font-cabinet)' }}
            >
              Cada día sin web, tus clientes eligen a tu{' '}
              <span className="text-brand-purple relative">
                competencia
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
              className="mt-6 text-lg md:text-xl text-brand-dark/70 max-w-lg leading-relaxed"
            >
              Web profesional con fotos de tu negocio, sistema para no perder
              clientes y ficha de Google. Lista en 10 días por 490&nbsp;€ + IVA.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mt-10">
              <Button href="#contacto" hasArrow size="lg">
                Ver cómo quedaría mi web
              </Button>
              <Button href="#pack" variant="secondary" size="lg">
                Qué incluye el pack
              </Button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-brand-dark/60"
            >
              <span>✓ Pago único, sin permanencia</span>
              <span>✓ La web es tuya</span>
              <span>✓ Lista en 10 días</span>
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
              <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-[60%_40%_50%_50%/50%_60%_40%_50%] bg-brand-purple flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 w-[200px] md:w-[260px]">
                  <div className="bg-brand-dark rounded-xl p-4">
                    <div className="flex gap-1.5 mb-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-brand-lime/40 rounded w-3/4" />
                      <div className="h-2 bg-brand-light-purple/40 rounded w-1/2" />
                      <div className="h-2 bg-brand-lime/30 rounded w-5/6" />
                      <div className="h-2 bg-white/20 rounded w-2/3" />
                    </div>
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
