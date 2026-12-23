'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PORTFOLIO } from '@/lib/constants';
import { staggerContainer, fadeUp } from '@/lib/animations';
import SectionHeading from '@/components/ui/SectionHeading';
import Container from '@/components/layout/Container';

export default function PortfolioSection() {
  return (
    <section id="trabajos" className="py-20 md:py-28">
      <Container>
        <SectionHeading
          badge="Nuestros trabajos"
          title="Webs reales que hemos creado"
          description="No usamos plantillas. Cada proyecto se diseña desde cero para el negocio del cliente."
        />

        <motion.div
          className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {PORTFOLIO.map((project) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeUp}
              className="group bg-white rounded-3xl border border-brand-purple/10 overflow-hidden shadow-sm hover:shadow-lg hover:border-brand-purple/25 transition-all duration-300"
            >
              {/* Browser mockup header */}
              <div className="bg-brand-dark px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 bg-white/10 rounded-md px-3 py-1 text-white/60 text-xs truncate">
                  {project.url.replace('https://', '')}
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-brand-lime transition-colors" />
              </div>

              {/* Real screenshot */}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <Image
                  src={project.image}
                  alt={`Web de ${project.name}`}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Info */}
              <div className="p-6 md:p-8">
                <h3 className="text-brand-dark font-bold text-lg">{project.name}</h3>
                <p className="text-brand-purple text-sm font-medium mt-0.5">{project.type}</p>
                <p className="text-brand-dark/70 text-sm leading-relaxed mt-3">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-brand-purple/8 text-brand-purple text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-brand-purple text-sm font-semibold group-hover:gap-2.5 transition-all duration-300">
                  Ver web
                  <ExternalLink className="w-4 h-4" />
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
