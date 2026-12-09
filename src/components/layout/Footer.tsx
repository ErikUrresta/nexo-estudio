import { Globe, Link2, Mail } from 'lucide-react';
import { FOOTER_SERVICES, FOOTER_COMPANY } from '@/lib/constants';
import Container from './Container';

export default function Footer() {
  return (
    <footer className="bg-brand-dark rounded-t-[3rem] mt-8">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <a href="#" className="text-white font-extrabold text-2xl tracking-tight" style={{ fontFamily: 'var(--font-cabinet)' }}>
              nexo <span className="text-brand-lime">estudio</span>
            </a>
            <p className="text-white/50 text-sm mt-4 leading-relaxed">
              Web profesional, fotos y gestión de clientes para tu negocio. Todo listo en 10 días.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-white/50 hover:text-brand-lime transition-colors" aria-label="Web">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/50 hover:text-brand-lime transition-colors" aria-label="Links">
                <Link2 className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/50 hover:text-brand-lime transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Servicios */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Servicios</h4>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>
                  <a href="#servicios" className="text-white/50 text-sm hover:text-brand-lime transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Empresa</h4>
            <ul className="space-y-3">
              {FOOTER_COMPANY.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-white/50 text-sm hover:text-brand-lime transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contacto</h4>
            <ul className="space-y-3 text-white/50 text-sm">
              <li>hola@nexoestudio.com</li>
              <li>+34 612 345 678</li>
              <li>Madrid, España</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">&copy; 2026 nexo estudio. Todos los derechos reservados.</p>
          <div className="flex gap-6 text-white/40 text-sm">
            <a href="#" className="hover:text-white/60 transition-colors">Política de privacidad</a>
            <a href="#" className="hover:text-white/60 transition-colors">Términos y condiciones</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
