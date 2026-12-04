import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Mail,
  QrCode,
  Plus,
  GraduationCap,
  Users,
  ExternalLink,
  Globe,
  ChevronDown,
  ChevronUp,
  Clock,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const REAL_WEB_PROJECTS = [
  {
    slug: 'canalejecutivo',
    title: 'Canal Ejecutivo',
    category: 'Páginas Web · EdTech & Academia Ejecutiva',
    domain: 'canalejecutivo.com',
    url: 'https://canalejecutivo.com/',
    image: './portfolio/canalejecutivo.png',
    desc: 'Plataforma web ejecutiva de alto impacto visual diseñada para la formación estratégica en Inteligencia Artificial, datos y liderazgo dirigida a gerentes, jefes y tomadores de decisión.',
    features: [
      'Diseño oscuro corporativo de alta conversión con identidad visual propia',
      'Acceso integrado a Academia Virtual e inicio de sesión para alumnos',
      'Secciones especializadas para Programas Ejecutivos y Capacitación In-Company',
      'Integración directa de atención comercial vía WhatsApp y testimonios',
    ],
    tags: ['Web Corporativa', 'Academia IA', 'In-Company', 'UX/UI Ejecutivo'],
  },
  {
    slug: 'tinkuyhub',
    title: 'Tinkuy Hub',
    category: 'Páginas Web · Ecosistema Digital & Aula Virtual',
    domain: 'tinkuyhub.com',
    url: 'https://tinkuyhub.com/',
    image: './portfolio/tinkuyhub.png',
    desc: 'Hub nacional de innovación colaborativa juvenil que conecta talentos, colectivos y organizaciones de todo el Perú con herramientas de formación y articulación.',
    features: [
      'Arquitectura multipágina moderna con Bento Grid interactivo y barra de anuncios',
      'Conexión directa con Aula Virtual (Academia Tinkuy) y registro de organizaciones',
      'Módulo de Mapa de Aliados estratégicos y navegación por 10 ejes de impacto',
      'Asistente conversacional flotante y optimización completa para dispositivos móviles',
    ],
    tags: ['Portal Multipágina', 'Aula Virtual', 'Mapa de Aliados', 'Diseño Moderno'],
  },
  {
    slug: 'pmp-tinkuyhub',
    title: 'Por Mi Parque',
    category: 'Páginas Web · Portal Institucional & Sostenibilidad',
    domain: 'pmp.tinkuyhub.com',
    url: 'https://pmp.tinkuyhub.com/',
    image: './portfolio/pmp-tinkuyhub.png',
    desc: 'Portal institucional para organización de voluntariado y consultoría ambiental en el Perú, combinando captación de voluntarios, servicios corporativos y educación climática.',
    features: [
      'Barra superior avanzada de Accesibilidad Web (contraste, tamaño de letra y lectura)',
      'Tablero de indicadores de impacto ambiental en vivo (+10,000 voluntarios movilizados)',
      'Secciones interactivas de Huella de Carbono, Huella Hídrica, Juegos y Campus Climático',
      'Módulos de conversión para voluntariado corporativo, alianzas y donaciones en línea',
    ],
    tags: ['Portal Institucional', 'Accesibilidad Web', 'Campus Climático', 'Indicadores'],
  },
];

/* 1. PORTAFOLIO: PÁGINAS WEB REALES (/portafolio) */
export function PortafolioPage({ navigate }) {
  const buildSimilarProjectWa = (projectTitle) => {
    const text = `Hola DILAS Soluciones Digitales, vi en su Portafolio el proyecto *${projectTitle}* y me gustaría cotizar una solución web similar para mi organización.`;
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      <section className="subpage-hero">
        <div className="hero-bg-grid" />
        <div className="container">
          <div className="breadcrumbs">
            <button type="button" className="link-reset" onClick={() => navigate('/')}>Inicio</button>
            <span>/</span>
            <strong style={{ color: '#67E8F9' }}>Portafolio · Páginas Web</strong>
          </div>
          <h1>
            Portafolio: <span className="grad-text">Páginas Web &amp; Plataformas Reales</span>
          </h1>
          <p className="subpage-lead">
            Explora nuestros sitios web publicados y operativos en producción. Haz clic en cualquiera de ellos para visitarlos en tiempo real y comprobar su velocidad, diseño y experiencia de usuario.
          </p>
        </div>
      </section>

      {/* SECCIÓN PRINCIPAL: PÁGINAS WEB REALES PUBLICADAS */}
      <section className="section" style={{ background: '#030711', color: '#FFFFFF' }}>
        <div className="container">
          <div className="sd-dark-sec-head">
            <span className="sd-pill-badge">Proyectos Realizados</span>
            <h2>Páginas Web en Producción</h2>
            <p>
              Plataformas diseñadas, estructuradas y desplegadas para organizaciones reales en educación ejecutiva, innovación e impacto sostenible.
            </p>
          </div>

          <div className="real-portfolio-stack">
            {REAL_WEB_PROJECTS.map((proj) => (
              <article key={proj.slug} className="real-project-card">
                {/* Columna Izquierda: Marco de Navegador con Captura Real */}
                <a
                  href={proj.url}
                  target="_blank"
                  rel="noreferrer"
                  className="real-browser-frame"
                  aria-label={`Visitar ${proj.title}`}
                >
                  <div className="real-browser-bar">
                    <div className="window-dots">
                      <span style={{ background: '#EF4444' }} />
                      <span style={{ background: '#F59E0B' }} />
                      <span style={{ background: '#10B981' }} />
                    </div>
                    <div className="real-domain-pill">
                      <Globe size={12} /> {proj.domain}
                    </div>
                    <span className="real-live-status">● Sitio Publicado ↗</span>
                  </div>
                  <div className="real-screenshot-wrap">
                    <img src={proj.image} alt={`Captura real de ${proj.title}`} loading="lazy" />
                  </div>
                </a>

                {/* Columna Derecha: Ficha Ejecutiva del Proyecto */}
                <div className="real-project-info">
                  <div>
                    <span className="real-cat-pill">{proj.category}</span>
                    <h3>{proj.title}</h3>
                    <p className="real-proj-desc">{proj.desc}</p>

                    <ul className="real-feat-list">
                      {proj.features.map((feat, i) => (
                        <li key={i}>
                          <CheckCircle2 size={17} color="#10B981" style={{ flexShrink: 0, marginTop: 3 }} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="sd-case-tags" style={{ marginBottom: 24 }}>
                      {proj.tags.map((t) => (
                        <span key={t} className="sd-case-tag">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="real-proj-actions">
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                    >
                      Visitar sitio web <ExternalLink size={16} />
                    </a>
                    <a
                      href={buildSimilarProjectWa(proj.title)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-dark-ghost"
                    >
                      Quiero una web así <MessageSquare size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div
            className="corp-banner"
            style={{
              marginTop: 72,
              background: '#0B1221',
              border: '1px solid rgba(56, 189, 248, 0.25)',
            }}
          >
            <div>
              <h3 style={{ fontSize: 24, marginBottom: 6 }}>¿Listo para lanzar la nueva plataforma de tu organización?</h3>
              <p style={{ color: '#CBD5E1', fontSize: 14.5 }}>
                Revisa nuestros paquetes de Páginas Web desde S/ 690 o solicita una propuesta personalizada.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={() => navigate('/soluciones/paginas-web')}>
                Ver Planes de Páginas Web <ArrowRight size={16} />
              </button>
              <button type="button" className="btn btn-emerald" onClick={() => navigate('/contacto')}>
                Solicitar Cotización
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* 2. NOSOTROS & ARQUITECTURA GRUPO DILAS (/nosotros) */
export function NosotrosPage({ navigate }) {
  return (
    <>
      <section className="subpage-hero">
        <div className="hero-bg-grid" />
        <div className="container">
          <div className="breadcrumbs">
            <button type="button" className="link-reset" onClick={() => navigate('/')}>Inicio</button>
            <span>/</span>
            <strong style={{ color: '#67E8F9' }}>Nosotros · {SITE_CONFIG.parentBrand}</strong>
          </div>
          <h1>
            Solidez empresarial y <span className="grad-text">tecnología hecha a tu medida.</span>
          </h1>
          <p className="subpage-lead">
            Unimos el respaldo corporativo de <strong>{SITE_CONFIG.parentBrand}</strong> con la agilidad e innovación técnica de <strong>{SITE_CONFIG.commercialBrand}</strong>.
          </p>
        </div>
      </section>

      <section className="section section-cloud">
        <div className="container">
          <div className="about-dual-cards">
            <div className="about-brand-box dark">
              <img src="./logos/grupo-dilas-oscuro.svg" alt="Grupo Dilas" style={{ height: 48, marginBottom: 20 }} />
              <h3>Marca Corporativa Matriz</h3>
              <p style={{ color: '#CBD5E1', marginTop: 10 }}>
                <strong>GRUPO DILAS®</strong> constituye nuestro paraguas institucional: respalda contratos corporativos, protege la propiedad intelectual, garantiza formalidad tributaria y asegura continuidad a largo plazo para cada cliente.
              </p>
            </div>

            <div className="about-brand-box light">
              <img src="./logos/dilas-soluciones-principal.svg" alt="Dilas Soluciones Digitales" style={{ height: 48, marginBottom: 20 }} />
              <h3>Unidad Especializada de Ingeniería</h3>
              <p style={{ color: '#475569', marginTop: 10 }}>
                <strong>DILAS Soluciones Digitales</strong> es nuestro brazo ejecutor especializado en diseño y desarrollo de páginas web, plataformas educativas Moodle, sistemas CRM y software empresarial a medida.
              </p>
            </div>
          </div>

          <div className="section-head" style={{ marginTop: 72 }}>
            <span className="eyebrow">Nuestra Filosofía</span>
            <h2>Cómo pensamos cada proyecto</h2>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-num">01 · CLARIDAD</span>
              <h4>Hablamos en claro</h4>
              <p>Sin tecnicismos confusos. Te explicamos qué necesita tu negocio, cuánto cuesta y qué retorno obtendrás.</p>
            </div>
            <div className="step-card">
              <span className="step-num">02 · PRECISIÓN</span>
              <h4>Hecho a tu medida</h4>
              <p>No forzamos plantillas rígidas: adaptamos cada flujo a la realidad comercial o educativa de tu organización.</p>
            </div>
            <div className="step-card">
              <span className="step-num">03 · HONESTIDAD</span>
              <h4>Transparencia real</h4>
              <p>Presupuestos cerrados por escrito, propiedad de tu dominio garantizada y demos reales que puedes probar antes.</p>
            </div>
            <div className="step-card">
              <span className="step-num">04 · CONTINUIDAD</span>
              <h4>Te acompañamos</h4>
              <p>No desaparecemos al entregar: te capacitamos y quedamos a tu lado con planes de soporte y evolución continua.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* 3. CONTACTO & COTIZADOR EJECUTIVO (/contacto) */
export function ContactoPage({ navigate }) {
  const [selectedServices, setSelectedServices] = useState(['Plataforma Educativa / Moodle']);
  const [orgType, setOrgType] = useState('Institución Educativa / Academia');
  const [timeline, setTimeline] = useState('Iniciar este mes (Prioritario)');
  const [clientName, setClientName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [notes, setNotes] = useState('');

  const options = [
    'Página Web / Tienda Online',
    'Plataforma Educativa / Moodle',
    'Sistema CRM & Ventas',
    'Software a Medida',
    'Soporte & Mantenimiento Cloud',
  ];

  const toggleService = (srv) => {
    setSelectedServices((prev) =>
      prev.includes(srv)
        ? prev.length > 1
          ? prev.filter((x) => x !== srv)
          : prev
        : [...prev, srv]
    );
  };

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hola equipo ejecutivo de *DILAS Soluciones Digitales*, deseo solicitar una propuesta:`,
      `• *Soluciones:* ${selectedServices.join(' + ')}`,
      `• *Organización:* ${orgType}`,
      `• *Plazo:* ${timeline}`,
      clientName ? `• *Contacto:* ${clientName}` : null,
      companyName ? `• *Empresa/Institución:* ${companyName}` : null,
      notes ? `• *Detalle:* ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines)}`;
  };

  return (
    <>
      <section className="subpage-hero">
        <div className="hero-bg-grid" />
        <div className="container">
          <div className="breadcrumbs">
            <button type="button" className="link-reset" onClick={() => navigate('/')}>Inicio</button>
            <span>/</span>
            <strong style={{ color: '#67E8F9' }}>Contacto &amp; Propuestas</strong>
          </div>
          <h1>
            Hagamos crecer <span className="grad-text">tu empresa o institución.</span>
          </h1>
          <p className="subpage-lead">
            Escríbenos directamente por WhatsApp, correo corporativo o configura tu solicitud abajo en menos de 30 segundos.
          </p>
        </div>
      </section>

      <section className="section section-cloud">
        <div className="container">
          <div className="contact-channels-row">
            <div className="channel-card">
              <MessageSquare size={26} color="#10B981" />
              <div>
                <h4>WhatsApp Comercial Directo</h4>
                <p>Respuesta ágil para consultas, demos y cotizaciones.</p>
                <strong>{SITE_CONFIG.whatsappDisplay}</strong>
              </div>
            </div>
            <div className="channel-card">
              <Mail size={26} color="#06B6D4" />
              <div>
                <h4>Correo Corporativo</h4>
                <p>Para términos de referencia (TDR) y licitaciones formales.</p>
                <strong>{SITE_CONFIG.email}</strong>
              </div>
            </div>
            <div className="channel-card">
              <Clock size={26} color="#1D4ED8" />
              <div>
                <h4>Horario de Atención</h4>
                <p>{SITE_CONFIG.location}</p>
                <strong>{SITE_CONFIG.schedule}</strong>
              </div>
            </div>
          </div>

          <div className="quote-wrap" style={{ marginTop: 34 }}>
            <div>
              <h3 style={{ fontSize: 24, color: '#0A2540', marginBottom: 20 }}>
                Configurador de Solicitud Ejecutiva
              </h3>

              <div className="form-group">
                <label className="form-label">1. ¿Qué necesitas implementar? (Selección múltiple)</label>
                <div className="choice-grid">
                  {options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`choice-chip ${selectedServices.includes(opt) ? 'selected' : ''}`}
                      onClick={() => toggleService(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">2. Tipo de organización</label>
                <div className="choice-grid">
                  {[
                    'Institución Educativa / Academia',
                    'Empresa / PYME en crecimiento',
                    'Corporativo / Industria',
                    'Emprendimiento en lanzamiento',
                  ].map((org) => (
                    <button
                      key={org}
                      type="button"
                      className={`choice-chip ${orgType === org ? 'selected' : ''}`}
                      onClick={() => setOrgType(org)}
                    >
                      {org}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group input-row">
                <div>
                  <label className="form-label">Nombre y Cargo</label>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="Ej. María Torres — Gerente"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                  />
                </div>
                <div>
                  <label className="form-label">Empresa o Institución</label>
                  <input
                    type="text"
                    className="text-input"
                    placeholder="Ej. Instituto / Empresa S.A.C."
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Cuéntanos brevemente tu proyecto</label>
                <input
                  type="text"
                  className="text-input"
                  placeholder="Ej. Necesitamos web institucional + aula Moodle para 300 alumnos..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>

            <div className="summary-box">
              <div>
                <img src="./logos/grupo-dilas-oscuro.svg" alt="Grupo Dilas" style={{ height: 38, marginBottom: 16 }} />
                <h3 style={{ fontSize: 21 }}>Resumen Listo para Enviar</h3>
                <div className="summary-lines">
                  <div><strong style={{ color: '#38BDF8' }}>Soluciones:</strong> {selectedServices.join(' + ')}</div>
                  <div><strong style={{ color: '#38BDF8' }}>Perfil:</strong> {orgType}</div>
                  {companyName && <div><strong style={{ color: '#38BDF8' }}>Entidad:</strong> {companyName}</div>}
                </div>
              </div>

              <div style={{ display: 'grid', gap: 10 }}>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-emerald"
                  style={{ width: '100%' }}
                >
                  <MessageSquare size={18} /> Enviar Solicitud por WhatsApp
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent('Cotización — ' + selectedServices.join(', '))}`}
                  className="btn btn-outline-light"
                  style={{ width: '100%', fontSize: 13.5 }}
                >
                  <Mail size={16} /> Enviar por Correo Corporativo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* 4. CONDICIONES COMERCIALES & FAQ (/condiciones) */
export function CondicionesPage({ navigate }) {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: '¿Cómo es la forma de pago en proyectos web, Moodle y software?',
      a: 'En proyectos ágiles (Landing Pages y Webs Corporativas) trabajamos con 50% de adelanto al iniciar y 50% al finalizar y aprobar el proyecto. En proyectos de mayor envergadura (Moodle Institucional, CRM personalizado y Software a Medida) operamos por hitos: 50% al inicio, 30% en entrega de entorno funcional y 20% al pase a producción.',
    },
    {
      q: '¿El dominio (.com / .pe / .edu.pe) queda a nombre de mi empresa?',
      a: 'Sí, siempre. Tu marca y tu dominio te pertenecen al 100%. Podemos asesorarte paso a paso para registrarlo directamente a tu nombre o gestionarlo por ti dejándote como titular oficial.',
    },
    {
      q: '¿Qué incluye la garantía técnica post-entrega?',
      a: 'Todos nuestros desarrollos incluyen entre 30 y 60 días calendario de garantía sin costo adicional para resolver cualquier ajuste técnico sobre el alcance contratado, además de videoguías de capacitación para tu equipo.',
    },
    {
      q: '¿Emiten factura electrónica y firman acuerdos de confidencialidad?',
      a: 'Sí. Bajo el respaldo de GRUPO DILAS®, formalizamos nuestros servicios con orden de servicio o contrato, acuerdo de confidencialidad (NDA) cuando el proyecto lo amerita y emisión de comprobantes electrónicos en el Perú.',
    },
  ];

  return (
    <>
      <section className="subpage-hero">
        <div className="hero-bg-grid" />
        <div className="container">
          <div className="breadcrumbs">
            <button type="button" className="link-reset" onClick={() => navigate('/')}>Inicio</button>
            <span>/</span>
            <strong style={{ color: '#67E8F9' }}>Condiciones Comerciales &amp; FAQ</strong>
          </div>
          <h1>
            Reglas claras, <span className="grad-text">garantías y transparencia.</span>
          </h1>
          <p className="subpage-lead">
            Conoce de antemano cómo trabajamos los plazos, formas de pago, dominios, alojamiento y garantías en todos nuestros servicios.
          </p>
        </div>
      </section>

      <section className="section section-cloud">
        <div className="container">
          <div className="plans-3-grid" style={{ marginBottom: 56 }}>
            <div className="step-card">
              <span className="step-num">PAGOS E HITOS</span>
              <h4>Inversión escalonada y segura</h4>
              <p>50% al iniciar y 50% contra entrega aprobada en sitios web; o hitos 50% / 30% / 20% en plataformas educativas y software a medida.</p>
            </div>
            <div className="step-card">
              <span className="step-num">PROPIEDAD DIGITAL</span>
              <h4>Tu dominio e información son tuyos</h4>
              <p>Respetamos la titularidad de tu dominio `.pe` o `.com`, tus bases de datos de clientes y el historial académico de tus estudiantes.</p>
            </div>
            <div className="step-card">
              <span className="step-num">GARANTÍA REAL</span>
              <h4>Respaldo post-lanzamiento</h4>
              <p>30 a 60 días de garantía directa incluida sin costo en cada entrega, más planes opcionales de soporte mensual o anual.</p>
            </div>
          </div>

          <div className="section-head">
            <span className="eyebrow">Preguntas Frecuentes</span>
            <h2>Dudas habituales antes de iniciar</h2>
          </div>

          <div className="faq-list">
            {faqs.map((f, i) => {
              const open = openIdx === i;
              return (
                <div key={i} className={`faq-item ${open ? 'open' : ''}`}>
                  <button type="button" className="faq-q" onClick={() => setOpenIdx(open ? -1 : i)}>
                    <span>{f.q}</span>
                    {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  {open && <div className="faq-a">{f.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
