'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock, Globe } from 'lucide-react';
import { staggerContainer, slideFromLeft, slideFromRight } from '@/lib/animations';
import Container from '@/components/layout/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

const SERVICE_OPTIONS = [
  'Pack de Inicio (490 € + IVA)',
  'Mantenimiento y soporte',
  'Google Business y reseñas',
  'Reservas online',
  'Tienda online',
  'Sesión de fotos extra',
  'Redes sociales',
  'Publicidad Google y Meta',
  'No estoy seguro/a',
];

export default function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    servicio: 'Pack de Inicio (490 € + IVA)',
    mensaje: '',
    privacidad: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const target = e.target;
    const value = target instanceof HTMLInputElement && target.type === 'checkbox'
      ? target.checked
      : target.value;
    setForm({ ...form, [target.name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyles =
    'w-full bg-brand-cream border border-brand-dark/15 rounded-xl px-4 py-3.5 text-brand-dark placeholder:text-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent transition-all duration-200';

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
              title="Reserva 15 minutos y te enseñamos cómo quedaría tu web"
              align="left"
              light
            />

            <div className="flex flex-col gap-5 mt-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-brand-lime" />
                </div>
                <div>
                  <p className="text-white/50 text-sm">WhatsApp</p>
                  <p className="text-white font-semibold">+34 612 345 678</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-brand-lime" />
                </div>
                <div>
                  <p className="text-white/50 text-sm">Email</p>
                  <p className="text-white font-semibold">hola@nexoestudio.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-purple/20 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-brand-lime" />
                </div>
                <div>
                  <p className="text-white/50 text-sm">Tiempo de respuesta</p>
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
                <p className="mt-3 text-brand-dark/60">
                  Gracias por contactarnos. Te responderemos en menos de 2 horas.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl p-8 md:p-10 flex flex-col gap-5"
              >
                <div>
                  <label htmlFor="nombre" className="block text-sm font-medium text-brand-dark mb-1.5">
                    Nombre *
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    required
                    value={form.nombre}
                    onChange={handleChange}
                    placeholder="Tu nombre"
                    className={inputStyles}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="telefono" className="block text-sm font-medium text-brand-dark mb-1.5">
                      Teléfono *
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
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-brand-dark mb-1.5">
                      Email <span className="text-brand-dark/40">(opcional)</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="tu@email.com"
                      className={inputStyles}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="servicio" className="block text-sm font-medium text-brand-dark mb-1.5">
                    ¿Qué te interesa?
                  </label>
                  <select
                    id="servicio"
                    name="servicio"
                    value={form.servicio}
                    onChange={handleChange}
                    className={inputStyles}
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="mensaje" className="block text-sm font-medium text-brand-dark mb-1.5">
                    Mensaje <span className="text-brand-dark/40">(opcional)</span>
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={3}
                    value={form.mensaje}
                    onChange={handleChange}
                    placeholder="Cuéntanos sobre tu negocio..."
                    className={`${inputStyles} resize-none`}
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="privacidad"
                    required
                    checked={form.privacidad}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 accent-brand-purple"
                  />
                  <span className="text-xs text-brand-dark/60 leading-relaxed">
                    He leído y acepto la{' '}
                    <a href="#" className="underline text-brand-purple">
                      política de privacidad
                    </a>
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 cursor-pointer bg-brand-lime text-brand-dark hover:bg-brand-lime-hover hover:scale-[1.03] active:scale-[0.97] px-7 py-3.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
                >
                  Reserva tu consulta gratis
                </button>
                <p className="text-center text-xs text-brand-dark/40">
                  Sin compromiso · Te respondemos en menos de 2 horas
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
