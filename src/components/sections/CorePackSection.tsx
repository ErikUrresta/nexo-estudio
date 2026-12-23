'use client';

import { motion } from 'framer-motion';
import { Monitor, Camera, Users, MessageCircle, MapPin, Shield, Globe, BookOpen } from 'lucide-react';
import { CORE_PACK_FEATURES, PACK_VALUE_BREAKDOWN, PACK_TOTAL_VALUE, PACK_PRICE } from '@/lib/constants';
import { fadeUp, staggerContainer, scaleIn } from '@/lib/animations';
import Button from '@/components/ui/Button';
import Container from '@/components/layout/Container';

const ICON_MAP = {
  Monitor, Camera, Users, MessageCircle, MapPin, Shield, Globe, BookOpen,
} as const;

export default function CorePackSection() {
  return (
    <section id="pack" className="bg-brand-purple py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-10 right-10 opacity-20 animate-float hidden md:block" aria-hidden="true">
        <div className="w-64 h-64 rounded-full bg-brand-lime/30" />
      </div>

      <Container className="relative z-10">
        <motion.div
          className="text-center mb-16"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="bg-white/20 text-white rounded-full px-5 py-2 text-sm font-semibold">
            Pago único · Sin permanencia
          </span>
          <h2
            className="mt-6 text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight"
            style={{ fontFamily: 'var(--font-cabinet)' }}
          >
            Esto es lo que te llevas por 490 &euro;
          </h2>
          <p className="text-white/80 text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
            Tu web, tus fotos y un sistema para no perder ni un cliente. En 10 días, funcionando.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {CORE_PACK_FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.icon];
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-lime/20 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-brand-lime" />
                </div>
                <h3 className="text-white font-bold text-base">{feature.title}</h3>
                <p className="text-white/70 text-sm mt-2 leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Price anchoring */}
        <motion.div
          className="mt-16 max-w-xl mx-auto"
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl px-8 py-8 md:px-10 md:py-10">
            <p className="text-white/60 text-xs uppercase tracking-widest text-center mb-6 font-semibold">
              Lo que incluye por separado
            </p>
            <div className="space-y-3">
              {PACK_VALUE_BREAKDOWN.map((row) => (
                <div key={row.item} className="flex justify-between items-center text-sm">
                  <span className="text-white/80">{row.item}</span>
                  <span className="text-white/60 line-through">{row.value}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/20 mt-5 pt-5 flex justify-between items-center">
              <span className="text-white/80 font-semibold">Valor real</span>
              <span className="text-white/70 line-through text-2xl">{PACK_TOTAL_VALUE}</span>
            </div>

            <div className="text-center mt-8">
              <p className="text-white/60 text-xs uppercase tracking-wide">Tu precio</p>
              <div className="inline-block bg-brand-lime/15 rounded-2xl px-8 py-3 mt-2">
                <p
                  className="text-white font-extrabold text-5xl md:text-6xl"
                  style={{ fontFamily: 'var(--font-cabinet)' }}
                >
                  {PACK_PRICE}
                </p>
              </div>
              <p className="text-white/80 text-sm mt-2">+ IVA · pago único</p>
              <p className="text-brand-lime text-sm font-medium mt-3">
                Con 2–3 clientes nuevos al mes, se paga solo en la primera semana.
              </p>
              <p className="text-white/60 text-xs mt-1">
                Este mes quedan plazas limitadas
              </p>
              <div className="mt-6">
                <Button href="#contacto" hasArrow size="lg">
                  Quiero mi web — Consulta gratis
                </Button>
              </div>
            </div>
          </div>

          <p className="text-white/50 text-xs mt-8 max-w-lg mx-auto text-center">
            No incluye: redacción de textos largos, tienda online ni gestión de redes (ver servicios adicionales).
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
