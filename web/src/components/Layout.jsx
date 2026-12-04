import React, { useState, useEffect } from 'react';
import {
  Globe,
  GraduationCap,
  Users,
  Code2,
  ShieldCheck,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  MessageSquare,
  Mail,
  MapPin,
  Tag,
  Layers,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useViewport } from '../hooks/useViewport';

const MEGA_SOLUTIONS = [
  {
    route: '/soluciones/paginas-web',
    title: 'Desarrollo Web & E-Commerce',
    desc: 'Landing pages, portales corporativos y tiendas online desde S/ 690',
    icon: Globe,
    color: '#22D3EE',
    bg: 'rgba(6, 182, 212, 0.16)',
  },
  {
    route: '/soluciones/moodle',
    title: 'Plataformas Moodle & EdTech',
    desc: 'Aulas virtuales, certificados QR y venta de cursos 24/7',
    icon: GraduationCap,
    color: '#34D399',
    bg: 'rgba(16, 185, 129, 0.16)',
  },
  {
    route: '/soluciones/crm',
    title: 'Sistemas CRM & WhatsApp',
    desc: 'Embudos de ventas, admisión educativa y cotizaciones',
    icon: Users,
    color: '#60A5FA',
    bg: 'rgba(59, 130, 246, 0.18)',
  },
  {
    route: '/soluciones/software-a-medida',
    title: 'Software a Medida & APIs',
    desc: 'Intranets, inventarios, portales de clientes e integraciones',
    icon: Code2,
    color: '#C084FC',
    bg: 'rgba(168, 85, 247, 0.18)',
  },
  {
    route: '/soluciones/soporte',
    title: 'Cloud, Soporte & Analítica',
    desc: 'Mantenimiento preventivo, backups diarios y servidores SLA',
    icon: ShieldCheck,
    color: '#FBBF24',
    bg: 'rgba(245, 158, 11, 0.16)',
  },
  {
    route: '/soluciones',
    title: 'Ver Todas las Soluciones',
    desc: 'Panorama completo del ecosistema digital Dilas',
    icon: Layers,
    color: '#9CA3AF',
    bg: 'rgba(148, 163, 184, 0.14)',
  },
];

export default function Layout({
  currentRoute,
  navigate,
  assistantOpen,
  setAssistantOpen,
  children,
}) {
  const { isDesktop } = useViewport();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [leadEmail, setLeadEmail] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (y / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentRoute]);

  // Cierra automáticamente el cajón móvil si el usuario rota la tablet o amplía a PC
  useEffect(() => {
    if (isDesktop && mobileOpen) {
      setMobileOpen(false);
    }
  }, [isDesktop, mobileOpen]);

  // Bloquea el scroll de fondo cuando el menú móvil/tablet está abierto
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const go = (route) => {
    setMegaOpen(false);
    setMobileOpen(false);
    navigate(route);
  };

  const scrollToHomeBlock = (elementId) => {
    setMegaOpen(false);
    setMobileOpen(false);
    if (currentRoute !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(elementId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 140);
    } else {
      const el = document.getElementById(elementId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const defaultWaUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hola equipo ejecutivo de DILAS Soluciones Digitales, quisiera conversar sobre una solución tecnológica para mi empresa o institución.'
  )}`;

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!leadEmail.trim()) return;
    const msg = `Hola DILAS Soluciones Digitales, dejo mi correo corporativo (${leadEmail}) para recibir brochure y novedades tecnológicas.`;
    window.open(
      `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
    setLeadEmail('');
  };

  return (
    <div className="app-shell">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* CABECERA ADAPTATIVA PC / TABLET / CELULAR */}
      <header
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        onMouseLeave={() => {
          if (isDesktop) setMegaOpen(false);
        }}
      >
        <div className="container nav-inner">
          <button
            type="button"
            className="nav-logo link-reset"
            onClick={() => go('/')}
            aria-label="Ir al inicio"
          >
            <img src="./logos/dilas-soluciones-oscuro.svg" alt="DILAS Soluciones Digitales" />
          </button>

          <nav className={`nav-links ${mobileOpen ? 'open' : ''}`}>
            <div
              className="mega-trigger-wrap"
              onMouseEnter={() => {
                if (isDesktop) setMegaOpen(true);
              }}
            >
              <button
                type="button"
                className={`nav-tab nav-tab-dropdown ${currentRoute.startsWith('/soluciones') ? 'active' : ''}`}
                onClick={() => setMegaOpen(!megaOpen)}
              >
                <span>Servicios</span>
                <ChevronDown size={16} className={megaOpen ? 'rot-180' : ''} />
              </button>

              {megaOpen && (
                <div className="mega-menu">
                  <div className="mega-grid">
                    {MEGA_SOLUTIONS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.route}
                          type="button"
                          className={`mega-card ${currentRoute === item.route ? 'current' : ''}`}
                          onClick={() => go(item.route)}
                        >
                          <div className="mega-icon" style={{ background: item.bg, color: item.color }}>
                            <Icon size={20} />
                          </div>
                          <div>
                            <div className="mega-title">{item.title}</div>
                            <div className="mega-desc">{item.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mega-footer">
                    <span>¿Buscas inversión referencial por plan?</span>
                    <button type="button" className="mega-price-btn" onClick={() => go('/precios')}>
                      <Tag size={14} /> Ver Resumen de Precios <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              className="nav-tab"
              onClick={() => scrollToHomeBlock('metodo-sec')}
            >
              Método de Trabajo
            </button>

            <button
              type="button"
              className={`nav-tab ${currentRoute === '/nosotros' ? 'active' : ''}`}
              onClick={() => go('/nosotros')}
            >
              Nosotros
            </button>

            <button
              type="button"
              className={`nav-tab ${currentRoute === '/portafolio' ? 'active' : ''}`}
              onClick={() => go('/portafolio')}
            >
              Portafolio
            </button>

            <button
              type="button"
              className={`nav-tab ${currentRoute === '/precios' ? 'active' : ''}`}
              onClick={() => go('/precios')}
            >
              Precios
            </button>

            <button
              type="button"
              className="btn-white-exec nav-conversemos"
              onClick={() => go('/contacto')}
            >
              Conversemos
            </button>
          </nav>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      <main className="page-transition" key={currentRoute}>
        {children}
      </main>

      {/* FOOTER NEGRO OBSIDIANA EJECUTIVO */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <img
                src="./logos/dilas-soluciones-oscuro.svg"
                alt="DILAS Soluciones Digitales"
                style={{ height: 42, maxWidth: '100%', marginBottom: 16 }}
              />
              <p style={{ fontSize: 14, marginBottom: 18, lineHeight: 1.65 }}>
                Transformamos ideas en soluciones digitales efectivas, personalizadas, robustas y seguras bajo el respaldo corporativo de <strong>{SITE_CONFIG.parentBrand}</strong>.
              </p>
              <div style={{ fontSize: 13.5, display: 'grid', gap: 6, marginBottom: 16 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <MapPin size={14} color="#22D3EE" style={{ flexShrink: 0 }} /> {SITE_CONFIG.location}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Mail size={14} color="#22D3EE" style={{ flexShrink: 0 }} /> {SITE_CONFIG.email}
                </span>
              </div>
              <img
                src="./logos/grupo-dilas-oscuro.svg"
                alt="Grupo Dilas Marca Registrada"
                style={{ height: 32, maxWidth: '100%', opacity: 0.9 }}
              />
            </div>

            <div>
              <h4>Compañía</h4>
              <ul>
                <li><button type="button" className="footer-link" onClick={() => go('/')}>Inicio</button></li>
                <li><button type="button" className="footer-link" onClick={() => scrollToHomeBlock('metodo-sec')}>Método de Trabajo</button></li>
                <li><button type="button" className="footer-link" onClick={() => go('/nosotros')}>Nosotros · {SITE_CONFIG.parentBrand}</button></li>
                <li><button type="button" className="footer-link" onClick={() => go('/portafolio')}>Portafolio · Páginas Web</button></li>
                <li><button type="button" className="footer-link" onClick={() => go('/condiciones')}>Condiciones Comerciales</button></li>
              </ul>
            </div>

            <div>
              <h4>Servicios</h4>
              <ul>
                <li><button type="button" className="footer-link" onClick={() => go('/soluciones/paginas-web')}>Páginas Web &amp; Tiendas</button></li>
                <li><button type="button" className="footer-link" onClick={() => go('/soluciones/moodle')}>Plataformas Moodle</button></li>
                <li><button type="button" className="footer-link" onClick={() => go('/soluciones/crm')}>Sistemas CRM &amp; Ventas</button></li>
                <li><button type="button" className="footer-link" onClick={() => go('/soluciones/software-a-medida')}>Software a Medida</button></li>
                <li><button type="button" className="footer-link" onClick={() => go('/precios')}>Resumen de Precios</button></li>
              </ul>
            </div>

            <div>
              <h4>Recibe nuestro Dossier Corporativo</h4>
              <p style={{ fontSize: 13.5, marginBottom: 12 }}>
                Déjanos tu correo empresarial y te enviaremos el catálogo actualizado de soluciones.
              </p>
              <form className="newsletter-box" onSubmit={handleNewsletterSubmit}>
                <input
                  type="email"
                  required
                  className="newsletter-input"
                  placeholder="Tu correo corporativo"
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                />
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Solicitar Dossier <ArrowRight size={15} />
                </button>
              </form>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} <strong>{SITE_CONFIG.parentBrand}</strong> · {SITE_CONFIG.commercialBrand}. Todos los derechos reservados.
            </span>
            <span>Lima, Perú</span>
          </div>
        </div>
      </footer>

      {/* BURBUJA Y MODAL DE ASISTENTE EJECUTIVO ("¿CÓMO PODEMOS AYUDARTE?") */}
      {assistantOpen && (
        <div className="assistant-modal">
          <div className="assistant-head">
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>¿Cómo podemos ayudarte?</div>
              <div style={{ fontSize: 12, color: '#BAE6FD' }}>Asistente DILAS Soluciones Digitales</div>
            </div>
            <button
              type="button"
              className="link-reset"
              onClick={() => setAssistantOpen(false)}
              aria-label="Cerrar asistente"
            >
              <X size={18} />
            </button>
          </div>
          <div className="assistant-body">
            <p style={{ fontSize: 13, color: '#D1D5DB' }}>
              Selecciona qué solución buscas explorar o agenda directamente con un especialista:
            </p>
            <div className="assistant-quick-list">
              <button
                type="button"
                className="assistant-opt"
                onClick={() => { setAssistantOpen(false); go('/soluciones/paginas-web'); }}
              >
                🌐 Necesito una Página Web o Tienda Virtual
              </button>
              <button
                type="button"
                className="assistant-opt"
                onClick={() => { setAssistantOpen(false); go('/soluciones/moodle'); }}
              >
                🎓 Implementar Plataforma Educativa Moodle
              </button>
              <button
                type="button"
                className="assistant-opt"
                onClick={() => { setAssistantOpen(false); go('/soluciones/crm'); }}
              >
                📈 Ordenar mis ventas con un Sistema CRM
              </button>
              <button
                type="button"
                className="assistant-opt"
                onClick={() => { setAssistantOpen(false); go('/portafolio'); }}
              >
                🚀 Ver Portafolio de Páginas Web Reales
              </button>
            </div>
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-emerald"
              style={{ width: '100%', padding: '11px 16px', fontSize: 13.5 }}
            >
              <MessageSquare size={16} /> Hablar por WhatsApp Ahora
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        className="assistant-fab"
        onClick={() => setAssistantOpen(!assistantOpen)}
        aria-label="Abrir asistente de contacto"
      >
        {assistantOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </button>
    </div>
  );
}
