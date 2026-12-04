import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  MessageSquare,
  Puzzle,
  TrendingUp,
  Layers,
  MonitorSmartphone,
  GraduationCap,
  Users,
  Code2,
  BarChart3,
  CheckSquare,
  Handshake,
  RefreshCw,
  Search,
  FileSpreadsheet,
  Box,
  Rocket,
  Building2,
  Globe2,
  ShieldCheck,
  Award,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const TYPEWRITER_WORDS = [
  'Inteligentes',
  'Escalables',
  'Educativas',
  'Trascendentes',
  'Rentables',
];

const BENTO_SERVICES = [
  {
    title: 'Desarrollo Web & E-Commerce',
    desc: 'Plataformas web corporativas, landing pages y tiendas virtuales de última generación que combinan diseño ejecutivo con alta velocidad y conversión.',
    route: '/soluciones/paginas-web',
    icon: MonitorSmartphone,
    artType: 'code',
  },
  {
    title: 'Plataformas Moodle & E-Learning',
    desc: 'Campus virtuales robustos para colegios, institutos, universidades y empresas. Aulas personalizadas, clases en vivo y certificados automáticos con QR.',
    route: '/soluciones/moodle',
    icon: GraduationCap,
    artType: 'edtech',
  },
  {
    title: 'Sistemas CRM & Atención WhatsApp',
    desc: 'Centraliza prospectos de redes sociales, web y WhatsApp en embudos comerciales claros para incrementar tus cierres de ventas y matrículas.',
    route: '/soluciones/crm',
    icon: Users,
    artType: 'crm',
  },
  {
    title: 'Software a Medida & Automatización',
    desc: 'Sistemas web empresariales, intranets, inventarios, portales de clientes e integraciones API/SUNAT adaptadas exactamente a tus operaciones.',
    route: '/soluciones/software-a-medida',
    icon: Code2,
    artType: 'software',
  },
  {
    title: 'Infraestructura Cloud, Soporte & Analítica',
    desc: 'Servidores de alta disponibilidad, copias de seguridad automatizadas, monitoreo continuo SLA y tableros ejecutivos para toma de decisiones.',
    route: '/soluciones/soporte',
    icon: BarChart3,
    artType: 'analytics',
  },
];

const ITERATIVE_STAGES = [
  {
    label: 'Descubrimiento',
    progress: 20,
    icon: Search,
    detail: 'Analizamos tus procesos actuales, metas comerciales o académicas y definimos requerimientos clave sin costo inicial.',
  },
  {
    label: 'Planificación',
    progress: 40,
    icon: FileSpreadsheet,
    detail: 'Estructuramos la arquitectura técnica, prototipos UX/UI, cronograma de hitos y presupuesto cerrado por contrato.',
  },
  {
    label: 'Desarrollo',
    progress: 65,
    icon: Code2,
    detail: 'Construimos e integramos tu web, aula Moodle, CRM o software mostrando avances iterativos en entorno de pruebas.',
  },
  {
    label: 'Testing QA',
    progress: 85,
    icon: Box,
    detail: 'Ejecutamos pruebas de seguridad SSL, velocidad en móviles, concurrencia de usuarios y validación funcional completa.',
  },
  {
    label: 'Despliegue',
    progress: 100,
    icon: Rocket,
    detail: 'Salimos en vivo en producción, capacitamos a tu equipo con videoguías y activamos garantía y acompañamiento continuo.',
  },
];

const CAROUSEL_CASES = [
  {
    category: 'Páginas Web & Academia Corporativa',
    title: 'Canal Ejecutivo — Formación de Élite',
    desc: 'Plataforma web ejecutiva y academia especializada en IA y liderazgo para gerentes y profesionales, con acceso a campus virtual y programas In-Company.',
    image: './portfolio/canalejecutivo.png',
    externalUrl: 'https://canalejecutivo.com/',
    tags: ['Página Web', 'EdTech & IA', 'Capacitación Ejecutiva', 'Aula Virtual'],
    route: '/portafolio',
    planRoute: '/soluciones/paginas-web',
  },
  {
    category: 'Ecosistema Web & Aula Virtual',
    title: 'Tinkuy Hub — Innovación Colaborativa',
    desc: 'Portal multipágina nacional con registro de organizaciones, Mapa Interactivo de Aliados, Academia Virtual integrada y diseño moderno de alto impacto.',
    image: './portfolio/tinkuyhub.png',
    externalUrl: 'https://tinkuyhub.com/',
    tags: ['Portal Multipágina', 'Mapa Interactivo', 'Aula Virtual', 'UX/UI'],
    route: '/portafolio',
    planRoute: '/soluciones/paginas-web',
  },
  {
    category: 'Portal Institucional & Sostenibilidad',
    title: 'Por Mi Parque — Voluntariado y Campus',
    desc: 'Plataforma institucional con barra de accesibilidad inclusiva, métricas de impacto ambiental, Campus Climático, juegos interactivos y módulo de donaciones.',
    image: './portfolio/pmp-tinkuyhub.png',
    externalUrl: 'https://pmp.tinkuyhub.com/',
    tags: ['Portal Institucional', 'Accesibilidad Web', 'Campus Virtual', 'Impacto'],
    route: '/portafolio',
    planRoute: '/soluciones/paginas-web',
  },
  {
    category: 'Sistemas & Automatización B2B',
    title: 'DILAS CRM & Campus Moodle Pro',
    desc: 'Soluciones empresariales listas para probar en vivo: embudos comerciales conectados a WhatsApp y aulas virtuales con emisión automática de certificados QR.',
    image: null,
    externalUrl: null,
    tags: ['Moodle LMS', 'CRM Kanban', 'WhatsApp API', 'Certificados QR'],
    route: '/portafolio',
    planRoute: '/soluciones/moodle',
  },
];

function CardArtwork({ type }) {
  return (
    <svg className="sd-card-art" viewBox="0 0 600 340" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <linearGradient id={`grad-${type}`} x1="0" y1="0" x2="600" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#0F172A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <rect width="600" height="340" fill={`url(#grad-${type})`} />
      {/* Subtle Architectural Tech Wireframes */}
      <g stroke="rgba(148,163,184,0.24)" strokeWidth="1.2">
        <line x1="0" y1="70" x2="600" y2="70" />
        <line x1="0" y1="150" x2="600" y2="150" />
        <line x1="0" y1="230" x2="600" y2="230" />
        <line x1="340" y1="0" x2="340" y2="340" />
        <line x1="460" y1="0" x2="460" y2="340" />
      </g>
      {type === 'code' && (
        <g stroke="rgba(56,189,248,0.45)" strokeWidth="2">
          <rect x="330" y="40" width="230" height="150" rx="12" fill="rgba(15,23,42,0.5)" />
          <line x1="355" y1="80" x2="465" y2="80" />
          <line x1="355" y1="108" x2="520" y2="108" />
          <line x1="355" y1="136" x2="430" y2="136" />
        </g>
      )}
      {type === 'edtech' && (
        <g stroke="rgba(52,211,153,0.5)" strokeWidth="2">
          <circle cx="460" cy="120" r="68" fill="rgba(6,78,59,0.35)" />
          <circle cx="460" cy="120" r="36" />
          <path d="M370 210 L460 165 L550 210" />
        </g>
      )}
      {type === 'crm' && (
        <g stroke="rgba(56,189,248,0.45)" strokeWidth="2">
          <circle cx="390" cy="95" r="24" />
          <circle cx="500" cy="85" r="30" />
          <circle cx="455" cy="185" r="28" />
          <line x1="412" y1="92" x2="470" y2="88" />
          <line x1="405" y1="115" x2="440" y2="162" />
          <line x1="488" y1="112" x2="468" y2="160" />
        </g>
      )}
      {type === 'software' && (
        <g stroke="rgba(148,163,184,0.5)" strokeWidth="2">
          <rect x="360" y="45" width="90" height="90" rx="12" />
          <rect x="470" y="95" width="90" height="90" rx="12" />
          <path d="M450 90 H495 V95" stroke="rgba(6,182,212,0.7)" />
        </g>
      )}
      {type === 'analytics' && (
        <g stroke="rgba(52,211,153,0.55)" strokeWidth="2.5">
          <polyline points="320,210 385,165 435,182 505,95 565,65" fill="none" />
          <rect x="350" y="185" width="22" height="65" fill="rgba(6,182,212,0.25)" />
          <rect x="405" y="150" width="22" height="100" fill="rgba(6,182,212,0.35)" />
          <rect x="460" y="120" width="22" height="130" fill="rgba(16,185,129,0.35)" />
          <rect x="515" y="85" width="22" height="165" fill="rgba(16,185,129,0.5)" />
        </g>
      )}
    </svg>
  );
}

export default function HomePage({ navigate, openAssistant }) {
  // Typewriter state
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Interactive Method stage (default index 2 = Desarrollo, matching 65% bar)
  const [stageIdx, setStageIdx] = useState(2);

  // 3D Case Carousel index + Touch Swipe support
  const [caseIdx, setCaseIdx] = useState(0);
  const touchStartX = useRef(null);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 42) {
      if (deltaX < 0) nextCase();
      else prevCase();
    }
    touchStartX.current = null;
  };

  useEffect(() => {
    const currentWord = TYPEWRITER_WORDS[wordIdx];
    const speed = deleting ? 45 : 90;

    const timer = setTimeout(() => {
      if (!deleting && charIdx < currentWord.length) {
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === currentWord.length) {
        setTimeout(() => setDeleting(true), 1400);
      } else if (deleting && charIdx > 0) {
        setCharIdx((c) => c - 1);
      } else if (deleting && charIdx === 0) {
        setDeleting(false);
        setWordIdx((w) => (w + 1) % TYPEWRITER_WORDS.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, wordIdx]);

  const typedText = TYPEWRITER_WORDS[wordIdx].slice(0, charIdx);

  const prevCase = () =>
    setCaseIdx((c) => (c - 1 + CAROUSEL_CASES.length) % CAROUSEL_CASES.length);
  const nextCase = () =>
    setCaseIdx((c) => (c + 1) % CAROUSEL_CASES.length);

  const leftIdx = (caseIdx - 1 + CAROUSEL_CASES.length) % CAROUSEL_CASES.length;
  const rightIdx = (caseIdx + 1) % CAROUSEL_CASES.length;

  return (
    <>
      {/* =======================================================
          1. HERO CINEMATOGRÁFICO CON VIDEO TECNOLÓGICO EN VIVO + 3 PILARES
          ======================================================= */}
      <section className="sd-hero-wrapper">
        <div className="sd-video-bg-container" aria-hidden="true">
          <video
            className="sd-hero-video"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          >
            <source src="./videos/hero-tech.mp4" type="video/mp4" />
          </video>
          <div className="sd-hero-video-overlay" />
        </div>

        <div className="container">
          <div className="sd-hero-center">
            <h1 className="sd-hero-title">
              Transforma Tu Negocio Con
              <br />
              Soluciones Digitales
              <span className="typewriter-line">
                <span className="typewriter-word">{typedText}</span>
                <span className="typewriter-cursor">|</span>
              </span>
            </h1>

            <p className="sd-hero-sub">
              Impulsa el potencial digital de tu empresa o institución con páginas web corporativas, plataformas educativas Moodle, sistemas CRM y software personalizado.
            </p>

            <div className="sd-hero-btns">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate('/portafolio')}
              >
                Explorar Portafolio <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn btn-dark-ghost"
                onClick={openAssistant}
              >
                Conversemos <MessageSquare size={16} />
              </button>
            </div>
          </div>

          {/* 3 Tarjetas Oscuras de Pilares */}
          <div className="sd-pillars-grid">
            <div className="sd-pillar-card">
              <div className="sd-pillar-icon">
                <Puzzle size={22} />
              </div>
              <h3>Soluciones a Medida</h3>
              <p>
                Tecnología que se adapta a las necesidades específicas, identidad institucional y objetivos reales de transformación de tu organización.
              </p>
            </div>

            <div className="sd-pillar-card">
              <div className="sd-pillar-icon">
                <TrendingUp size={22} />
              </div>
              <h3>Enfoque en Valor</h3>
              <p>
                Optimizamos procesos comerciales y académicos, reducimos tiempos operativos y multiplicamos tus conversiones desde el primer mes.
              </p>
            </div>

            <div className="sd-pillar-card">
              <div className="sd-pillar-icon">
                <Layers size={22} />
              </div>
              <h3>Escalabilidad</h3>
              <p>
                Arquitectura moderna, segura y respaldada contractualmente por nuestra marca corporativa para crecer junto a tu empresa sin límites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          2. SECCIÓN BLANCA: SOLUCIONES QUE IMPULSAN EL FUTURO (2+2+1)
          ======================================================= */}
      <section id="servicios-sec" className="sd-white-section">
        <div className="container">
          <div className="sd-sec-head">
            <span className="sd-pill-badge">Nuestros Servicios</span>
            <h2>Soluciones Que Impulsan el Futuro</h2>
            <p>
              Transformamos requerimientos en plataformas digitales de alto impacto, robustas, seguras y centradas en generar resultados tangibles.
            </p>
          </div>

          <div className="sd-bento-pair">
            {BENTO_SERVICES.slice(0, 2).map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="sd-dark-photo-card"
                  onClick={() => navigate(srv.route)}
                >
                  <CardArtwork type={srv.artType} />
                  <div className="sd-card-overlay" />
                  <div className="sd-card-icon-glass">
                    <Icon size={26} />
                  </div>
                  <div className="sd-card-content">
                    <h3>{srv.title}</h3>
                    <p>{srv.desc}</p>
                    <span className="sd-card-action">
                      Ver planes y alcance <ArrowRight size={15} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="sd-bento-pair">
            {BENTO_SERVICES.slice(2, 4).map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.title}
                  className="sd-dark-photo-card"
                  onClick={() => navigate(srv.route)}
                >
                  <CardArtwork type={srv.artType} />
                  <div className="sd-card-overlay" />
                  <div className="sd-card-icon-glass">
                    <Icon size={26} />
                  </div>
                  <div className="sd-card-content">
                    <h3>{srv.title}</h3>
                    <p>{srv.desc}</p>
                    <span className="sd-card-action">
                      Ver planes y alcance <ArrowRight size={15} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="sd-bento-center-row">
            {(() => {
              const srv = BENTO_SERVICES[4];
              const Icon = srv.icon;
              return (
                <div
                  className="sd-dark-photo-card"
                  onClick={() => navigate(srv.route)}
                >
                  <CardArtwork type={srv.artType} />
                  <div className="sd-card-overlay" />
                  <div className="sd-card-icon-glass">
                    <Icon size={26} />
                  </div>
                  <div className="sd-card-content">
                    <h3>{srv.title}</h3>
                    <p>{srv.desc}</p>
                    <span className="sd-card-action">
                      Ver planes de continuidad <ArrowRight size={15} />
                    </span>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* =======================================================
          3. NUESTRO MÉTODO DE TRABAJO: DE LA IDEA A LA REALIDAD DIGITAL
          ======================================================= */}
      <section id="metodo-sec" className="sd-gray-section">
        <div className="container">
          <div className="sd-sec-head">
            <span className="sd-pill-badge">Nuestro Método de Trabajo</span>
            <h2>De la Idea a la Realidad Digital</h2>
            <p>
              Construimos soluciones robustas y escalables combinando ingeniería propia con estándares verificados y metodologías ágiles para garantizar menor riesgo en cada entrega.
            </p>
          </div>

          <div className="sd-method-board">
            <div className="sd-method-top-grid">
              <div className="sd-method-mini-card">
                <div className="sd-circle-icon">
                  <Code2 size={24} />
                </div>
                <h4>Módulos &amp; Arquitectura Propia</h4>
                <p>Componentes de software y plantillas ejecutivas desarrolladas in-house a medida.</p>
              </div>

              <div className="sd-method-mini-card">
                <div className="sd-circle-icon">
                  <CheckSquare size={24} />
                </div>
                <h4>Software Verificado</h4>
                <p>Ecosistemas probados como Moodle LMS, pasarelas oficiales y servidores Cloud seguros.</p>
              </div>

              <div className="sd-method-mini-card">
                <div className="sd-circle-icon">
                  <Handshake size={24} />
                </div>
                <h4>Respaldo {SITE_CONFIG.parentBrand}</h4>
                <p>Acompañamiento formal con contratos claros, capacitación y garantía técnica incluida.</p>
              </div>
            </div>

            <div className="sd-connector-arrow">
              <div className="sd-connector-line" />
              <div className="sd-connector-dot">↓</div>
            </div>

            <div className="sd-iterative-box">
              <div className="sd-iter-head">
                <div>
                  <h3 style={{ fontSize: 22, color: '#0B111E', marginBottom: 6 }}>
                    Proyecto de Adaptación Ejecutiva
                  </h3>
                  <p style={{ fontSize: 14.5, color: '#525E71' }}>
                    Trabajamos iterativamente contigo para adaptar cada plataforma a tus necesidades exactas. (Haz clic en cada fase):
                  </p>
                </div>
                <span className="sd-iter-badge">
                  Desarrollo Iterativo <RefreshCw size={16} />
                </span>
              </div>

              <div className="sd-progress-track">
                <div
                  className="sd-progress-fill"
                  style={{ width: `${ITERATIVE_STAGES[stageIdx].progress}%` }}
                />
              </div>

              <div className="sd-stages-row">
                {ITERATIVE_STAGES.map((st, idx) => {
                  const StIcon = st.icon;
                  const reached = idx <= stageIdx;
                  const current = idx === stageIdx;
                  return (
                    <button
                      key={st.label}
                      type="button"
                      className={`sd-stage-btn ${reached ? 'reached' : ''} ${current ? 'current' : ''}`}
                      onClick={() => setStageIdx(idx)}
                    >
                      <div className="sd-stage-circle">
                        <StIcon size={17} />
                      </div>
                      <span className="sd-stage-label">{st.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="sd-stage-detail">
                <strong>Fase {stageIdx + 1} — {ITERATIVE_STAGES[stageIdx].label}:</strong>{' '}
                {ITERATIVE_STAGES[stageIdx].detail}
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 42 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate('/contacto')}
            >
              Cuéntanos Sobre Tu Proyecto <MessageSquare size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* =======================================================
          4. UNIVERSO OSCURO CONTINUO: NÚMEROS + CARRUSEL 3D + TESTIMONIOS + CTA
          ======================================================= */}
      <section className="sd-obsidian-universe">
        <div className="container">
          {/* A. SOBRE NOSOTROS · INDICADORES */}
          <div id="numeros-sec" className="sd-dark-sec-head">
            <span className="sd-pill-badge">Sobre Nosotros</span>
            <h2>Nuestros Estándares</h2>
            <p>
              En un mercado donde la improvisación es frecuente, aportamos ingeniería ordenada, precios transparentes y respaldo institucional {SITE_CONFIG.parentBrand}.
            </p>
          </div>

          <div className="sd-numbers-grid">
            <div className="sd-num-card">
              <div className="sd-num-icon"><ShieldCheck size={20} /></div>
              <div className="sd-num-big">99.9%</div>
              <p>Disponibilidad en despliegues Cloud para web, CRM y aulas virtuales Moodle.</p>
            </div>
            <div className="sd-num-card">
              <div className="sd-num-icon"><Building2 size={20} /></div>
              <div className="sd-num-big">5</div>
              <p>Líneas especializadas integradas bajo DILAS Soluciones Digitales.</p>
            </div>
            <div className="sd-num-card">
              <div className="sd-num-icon"><Award size={20} /></div>
              <div className="sd-num-big">100%</div>
              <p>Propiedad del dominio y autonomía garantizada para cada cliente.</p>
            </div>
            <div className="sd-num-card">
              <div className="sd-num-icon"><Globe2 size={20} /></div>
              <div className="sd-num-big">LATAM</div>
              <p>Base operativa en Perú con capacidad de atención regional remota.</p>
            </div>
          </div>

          {/* B. PORTAFOLIO REAL & CASOS DE ÉXITO (CARRUSEL 3D) */}
          <div id="casos-sec" className="sd-dark-sec-head">
            <span className="sd-pill-badge">Portafolio Real</span>
            <h2>Nuestros Proyectos. Nuestra Mejor Presentación.</h2>
            <p>
              Conoce las páginas web y plataformas reales en producción desarrolladas con altos estándares de diseño, velocidad y conversión.
            </p>
          </div>

          <div className="sd-tech-logos-row">
            <a href="https://canalejecutivo.com/" target="_blank" rel="noreferrer" className="sd-tech-tile">CANAL EJECUTIVO</a>
            <a href="https://tinkuyhub.com/" target="_blank" rel="noreferrer" className="sd-tech-tile">TINKUY HUB</a>
            <a href="https://pmp.tinkuyhub.com/" target="_blank" rel="noreferrer" className="sd-tech-tile">POR MI PARQUE</a>
            <div className="sd-tech-tile">MOODLE LMS</div>
            <div className="sd-tech-tile">WHATSAPP API</div>
            <div className="sd-tech-tile">GRUPO DILAS®</div>
          </div>

          <div
            className="sd-carousel-stage"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className="sd-carousel-arrow desktop-arrow"
              onClick={prevCase}
              aria-label="Anterior"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="sd-carousel-cards">
              {/* Tarjeta Lateral Izquierda */}
              <div className="sd-case-slide side" onClick={prevCase}>
                <div
                  className="sd-case-banner"
                  style={
                    CAROUSEL_CASES[leftIdx].image
                      ? {
                          backgroundImage: `linear-gradient(180deg, rgba(3,7,17,0.35), rgba(3,7,17,0.88)), url(${CAROUSEL_CASES[leftIdx].image})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'top center',
                        }
                      : undefined
                  }
                >
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#67E8F9' }}>
                    {CAROUSEL_CASES[leftIdx].category}
                  </span>
                </div>
                <div className="sd-case-body">
                  <h3>{CAROUSEL_CASES[leftIdx].title}</h3>
                  <p>{CAROUSEL_CASES[leftIdx].desc}</p>
                </div>
              </div>

              {/* Tarjeta Central Activa */}
              <div className="sd-case-slide center">
                <div
                  className="sd-case-banner"
                  style={
                    CAROUSEL_CASES[caseIdx].image
                      ? {
                          height: 215,
                          backgroundImage: `linear-gradient(180deg, rgba(3,7,17,0.22) 0%, rgba(3,7,17,0.88) 100%), url(${CAROUSEL_CASES[caseIdx].image})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'top center',
                        }
                      : { height: 215 }
                  }
                >
                  <span
                    style={{
                      display: 'inline-block',
                      width: 'fit-content',
                      background: 'rgba(3, 7, 17, 0.78)',
                      border: '1px solid rgba(56, 189, 248, 0.5)',
                      color: '#67E8F9',
                      padding: '4px 12px',
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 700,
                    }}
                  >
                    {CAROUSEL_CASES[caseIdx].category}
                  </span>
                  <div style={{ fontSize: 12, color: '#34D399', fontFamily: 'JetBrains Mono', fontWeight: 700 }}>
                    ● PROYECTO EN PRODUCCIÓN
                  </div>
                </div>
                <div className="sd-case-body">
                  <h3>{CAROUSEL_CASES[caseIdx].title}</h3>
                  <p>{CAROUSEL_CASES[caseIdx].desc}</p>
                  <div className="sd-case-tags">
                    {CAROUSEL_CASES[caseIdx].tags.map((t) => (
                      <span key={t} className="sd-case-tag">{t}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
                    {CAROUSEL_CASES[caseIdx].externalUrl ? (
                      <a
                        href={CAROUSEL_CASES[caseIdx].externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#22D3EE', fontWeight: 700, fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 5 }}
                      >
                        Visitar sitio web ↗
                      </a>
                    ) : null}
                    <button
                      type="button"
                      className="link-reset"
                      style={{ color: '#FFFFFF', fontWeight: 600, fontSize: 13.5, display: 'inline-flex', alignItems: 'center', gap: 5 }}
                      onClick={() => navigate('/portafolio')}
                    >
                      Ver todo el Portafolio <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Tarjeta Lateral Derecha */}
              <div className="sd-case-slide side" onClick={nextCase}>
                <div
                  className="sd-case-banner"
                  style={
                    CAROUSEL_CASES[rightIdx].image
                      ? {
                          backgroundImage: `linear-gradient(180deg, rgba(3,7,17,0.35), rgba(3,7,17,0.88)), url(${CAROUSEL_CASES[rightIdx].image})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'top center',
                        }
                      : undefined
                  }
                >
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#67E8F9' }}>
                    {CAROUSEL_CASES[rightIdx].category}
                  </span>
                </div>
                <div className="sd-case-body">
                  <h3>{CAROUSEL_CASES[rightIdx].title}</h3>
                  <p>{CAROUSEL_CASES[rightIdx].desc}</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="sd-carousel-arrow desktop-arrow"
              onClick={nextCase}
              aria-label="Siguiente"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="sd-dots-row">
            <button
              type="button"
              className="sd-carousel-arrow mobile-arrow"
              onClick={prevCase}
              aria-label="Proyecto anterior"
            >
              <ChevronLeft size={18} />
            </button>
            {CAROUSEL_CASES.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`sd-dot ${i === caseIdx ? 'active' : ''}`}
                onClick={() => setCaseIdx(i)}
                aria-label={`Ir al caso ${i + 1}`}
              />
            ))}
            <button
              type="button"
              className="sd-carousel-arrow mobile-arrow"
              onClick={nextCase}
              aria-label="Siguiente proyecto"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* C. COMPROMISO DE VALOR / ENFOQUE SECTORIAL */}
          <div id="testimonios-sec" className="sd-dark-sec-head">
            <span className="sd-pill-badge">Impacto Sectorial</span>
            <h2>Soluciones Que Marcan La Diferencia</h2>
            <p>
              Descubre cómo nuestra arquitectura resuelve los desafíos reales de instituciones educativas y empresas en crecimiento.
            </p>
          </div>

          <div className="sd-testimonials-grid">
            <div className="sd-testi-card">
              <div className="sd-stars">★★★★★</div>
              <p className="sd-testi-quote">
                “Contar con un Campus Virtual Moodle propio, rápido en evaluaciones y con certificados QR automáticos eleva de inmediato el prestigio institucional frente a alumnos y empresas clientes.”
              </p>
              <div className="sd-testi-author">
                <div className="sd-avatar-circle">ED</div>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff', fontSize: 14.5 }}>
                    Soluciones para Educación &amp; Capacitación
                  </div>
                  <div style={{ fontSize: 12.5, color: '#22D3EE' }}>
                    Institutos · Academias · Centros SST · Universidades
                  </div>
                </div>
              </div>
            </div>

            <div className="sd-testi-card">
              <div className="sd-stars">★★★★★</div>
              <p className="sd-testi-quote">
                “Integrar la Página Web Corporativa directamente con el CRM y WhatsApp elimina las fugas de clientes potenciales y da control total a gerencia sobre las ventas de cada semana.”
              </p>
              <div className="sd-testi-author">
                <div className="sd-avatar-circle">B2B</div>
                <div>
                  <div style={{ fontWeight: 700, color: '#fff', fontSize: 14.5 }}>
                    Soluciones para Empresas &amp; Corporaciones
                  </div>
                  <div style={{ fontSize: 12.5, color: '#10B981' }}>
                    Servicios B2B · Comercio · Ingeniería · Salud
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* D. LIDERA EL CAMBIO HOY · CONTÁCTANOS */}
          <div className="sd-dark-sec-head" style={{ marginBottom: 36 }}>
            <span className="sd-pill-badge">Contacto</span>
            <h2>Lidera El Cambio Hoy</h2>
            <p>Incorpora tecnología ejecutiva y transforma desafíos operativos en oportunidades de crecimiento.</p>
          </div>

          <div className="sd-contact-cta-box">
            <video
              className="sd-cta-bg-video"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden="true"
            >
              <source src="./videos/cta-network.mp4" type="video/mp4" />
            </video>
            <div className="sd-cta-video-mask" aria-hidden="true" />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <h3>Contáctanos</h3>
              <p>Escríbenos y comencemos la transformación digital de tu organización juntos.</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => navigate('/contacto')}
                >
                  Conversemos <ArrowRight size={17} />
                </button>
                <button
                  type="button"
                  className="btn btn-dark-ghost"
                  onClick={() => navigate('/precios')}
                >
                  Ver Resumen de Precios
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
