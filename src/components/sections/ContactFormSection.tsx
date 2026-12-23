'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock } from 'lucide-react';
import { staggerContainer, slideFromLeft, slideFromRight } from '@/lib/animations';
import Container from '@/components/layout/Container';
import SectionHeading from '@/components/ui/SectionHeading';

export default function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nombre: '',
    telefono: '',
    privacidad: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const target = e.target;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    setForm({ ...form, [target.name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyles =
    'w-full bg-brand-cream border border-brand-dark/15 rounded-xl px-4 py-4 text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent transition-all duration-200 text-base';

  return (
    <section id="contacto" className="bg-brand-dark py-20 md:py-28">
      <Container>
        <motion.div
          className="flex flex-col-reverse lg:flex-row gap-14 lg:gap-20 items-start"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          {/* Info */}
          <motion.div variants={slideFromLeft} className="flex-1 flex flex-col gap-8">
            <SectionHeading
              badge="Contacto"
              title="Cuéntanos qué necesitas"
              align="left"
              light
            />

            <div className="flex flex-col gap-5 mt-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-brand-lime" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">WhatsApp</p>
                  <p className="text-white font-semibold">+34 612 345 678</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-brand-lime" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Email</p>
                  <p className="text-white font-semibold">hola@nexoestudio.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-brand-lime" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Tiempo de respuesta</p>
                  <p className="text-white font-semibold">Menos de 2 horas</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div variants={slideFromRight} className="flex-1 w-full">
            {submitted ? (
              <div className="bg-white rounded-3xl p-10 md:p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-brand-lime/20 flex items-center justify-center mx-auto">
                  <Mail className="w-8 h-8 text-brand-purple" />
                </div>
                <h3 className="mt-6 text-2xl font-bold text-brand-dark">
                  ¡Mensaje enviado!
                </h3>
                <p className="mt-3 text-brand-dark/70">
                  Gracias por contactarnos. Te respondemos en menos de 2 horas.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-8 md:p-10 flex flex-col gap-5"
              >
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-brand-dark mb-1.5">
                    Tu nombre *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    required
                    value={form.nombre}
                    onChange={handleChange}
                    placeholder="¿Cómo te llamas?"
                    className={inputStyles}
                  />
                </div>

                <div>
                  <label htmlFor="telefono" className="block text-sm font-medium text-brand-dark mb-1.5">
                    Tu teléfono *
                  </label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    required
                    value={form.telefono}
                    onChange={handleChange}
                    placeholder="+34 600 000 000"
                    className={inputStyles}
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer py-1">
                  <input
                    type="checkbox"
                    name="privacidad"
                    required
                    checked={form.privacidad}
                    onChange={handleChange}
                    className="mt-0.5 w-5 h-5 accent-brand-purple"
                  />
                  <span className="text-sm text-brand-dark/70 leading-relaxed">
                    He leído y acepto la{' '}
                    <a href="#" className="underline text-brand-purple">
                      política de privacidad
                    </a>
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 cursor-pointer bg-brand-lime text-brand-dark hover:bg-brand-lime-hover hover:scale-[1.03] active:scale-[0.97] px-7 py-4 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
                >
                  Quiero mi web — Consulta gratis
                </button>
                <p className="text-center text-sm text-brand-dark/50">
                  Sin compromiso · Te llamamos en menos de 2 horas
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
