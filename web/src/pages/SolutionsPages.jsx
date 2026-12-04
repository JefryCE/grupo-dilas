import React from 'react';
import {
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Globe,
  GraduationCap,
  Users,
  Code2,
  Clock,
  Play,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  WEB_PLANS,
  MOODLE_PLANS,
  CRM_SYSTEMS,
  CUSTOM_PROBLEMS,
  SUPPORT_PLANS,
} from '../data/catalogData';

function PageHero({ breadcrumb, title, highlight, subtitle, navigate, ctaText, ctaAction }) {
  return (
    <section className="subpage-hero">
      <div className="hero-bg-grid" />
      <div className="container">
        <div className="breadcrumbs">
          <button type="button" className="link-reset" onClick={() => navigate('/')}>
            Inicio
          </button>
          <span>/</span>
          {breadcrumb.map((b, i) => (
            <React.Fragment key={i}>
              {b.route ? (
                <button type="button" className="link-reset" onClick={() => navigate(b.route)}>
                  {b.label}
                </button>
              ) : (
                <strong style={{ color: '#67E8F9' }}>{b.label}</strong>
              )}
              {i < breadcrumb.length - 1 && <span>/</span>}
            </React.Fragment>
          ))}
        </div>

        <h1>
          {title} {highlight && <span className="grad-text">{highlight}</span>}
        </h1>
        <p className="subpage-lead">{subtitle}</p>

        {ctaText && (
          <div style={{ marginTop: 26, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={ctaAction}>
              {ctaText} <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function waPlanLink(planName) {
  const msg = `Hola DILAS Soluciones Digitales, me interesa recibir información y contratar el plan: *${planName}*.`;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

/* 1. HUB GENERAL DE SOLUCIONES (/soluciones) */
export function SolucionesHubPage({ navigate }) {
  const cards = [
    {
      title: 'Páginas Web & E-Commerce',
      tag: 'Desde S/ 690 · Pago único',
      desc: 'Landing pages de conversión, sitios web empresariales multipágina y tiendas virtuales integradas con pasarelas de pago en el Perú.',
      route: '/soluciones/paginas-web',
      icon: Globe,
      color: '#06B6D4',
    },
    {
      title: 'Plataformas Educativas Moodle',
      tag: 'Desde S/ 2,200 · Especialidad EdTech',
      desc: 'Aulas virtuales institucionales para colegios, institutos, academias y empresas. Certificados QR automáticos, clases en vivo y matrícula online.',
      route: '/soluciones/moodle',
      icon: GraduationCap,
      color: '#10B981',
    },
    {
      title: 'Sistemas CRM & Ventas B2B',
      tag: 'Desde S/ 149/mes + Setup',
      desc: 'Sistemas listos y configurables para ordenar tus prospectos de WhatsApp, emitir cotizaciones PDF en segundos y controlar cobranzas.',
      route: '/soluciones/crm',
      icon: Users,
      color: '#1D4ED8',
    },
    {
      title: 'Software a Medida & APIs',
      tag: 'Cotización por etapas claras',
      desc: 'Construimos el sistema exacto para la forma en que opera tu negocio: inventarios, intranets, portales de clientes e integraciones SUNAT.',
      route: '/soluciones/software-a-medida',
      icon: Code2,
      color: '#7C3AED',
    },
    {
      title: 'Soporte, Cloud & Mantenimiento',
      tag: 'Desde S/ 79/mes',
      desc: 'Garantía post-entrega y planes mensuales/anuales de administración Cloud, backups diarios, seguridad SSL y mejoras continuas.',
      route: '/soluciones/soporte',
      icon: ShieldCheck,
      color: '#0D9488',
    },
  ];

  return (
    <>
      <PageHero
        navigate={navigate}
        breadcrumb={[{ label: 'Soluciones' }]}
        title="¿Qué solución digital necesita"
        highlight="tu organización?"
        subtitle="Ingeniería tecnológica modular con el respaldo corporativo de GRUPO DILAS®. Puedes iniciar con una solución puntual e integrarla más adelante a medida que creces."
        ctaText="Ver Resumen General de Precios"
        ctaAction={() => navigate('/precios')}
      />

      <section className="section section-cloud">
        <div className="container">
          <div className="services-grid">
            {cards.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.route} className="service-card">
                  <div>
                    <div className="srv-top-row">
                      <div
                        className="srv-icon"
                        style={{ background: `${c.color}18`, color: c.color }}
                      >
                        <Icon size={27} />
                      </div>
                      <span className="price-pill-mini">{c.tag}</span>
                    </div>
                    <h3>{c.title}</h3>
                    <p>{c.desc}</p>
                  </div>
                  <button
                    type="button"
                    className="srv-link link-reset"
                    onClick={() => navigate(c.route)}
                  >
                    Entrar a ver planes e incluye <ArrowRight size={16} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

/* 2. PÁGINAS WEB & E-COMMERCE (/soluciones/paginas-web) */
export function PaginasWebPage({ navigate }) {
  return (
    <>
      <PageHero
        navigate={navigate}
        breadcrumb={[
          { label: 'Soluciones', route: '/soluciones' },
          { label: 'Páginas Web' },
        ]}
        title="Una página web ejecutiva para que"
        highlight="más clientes confíen y te compren."
        subtitle="Desde páginas ágiles de captación hasta portales corporativos B2B y tiendas online completas. Diseño rápido, móvil y conectado directo a tu WhatsApp."
      />

      {WEB_PLANS.map((group, gIdx) => (
        <section
          key={group.category}
          className={`section ${gIdx % 2 === 0 ? 'section-cloud' : ''}`}
        >
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Categoría 0{gIdx + 1}</span>
              <h2>{group.category}</h2>
              <p>{group.subtitle}</p>
            </div>

            <div className="plans-3-grid">
              {group.plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`plan-card ${plan.featured ? 'plan-featured' : ''}`}
                >
                  <div>
                    {plan.badge && <span className="plan-badge">{plan.badge}</span>}
                    <h3>{plan.name}</h3>
                    <div className="plan-price-row">
                      <span className="plan-price">{plan.price}</span>
                      <span className="plan-billing">{plan.billing}</span>
                    </div>
                    <div className="plan-delivery">
                      <Clock size={14} /> Entrega estimada: {plan.delivery}
                    </div>
                    <p className="plan-desc">{plan.desc}</p>
                    <ul className="feature-list">
                      {plan.features.map((f, i) => (
                        <li key={i}>
                          <CheckCircle2
                            size={17}
                            color="#10B981"
                            style={{ flexShrink: 0, marginTop: 3 }}
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={waPlanLink(`Página Web — ${plan.name} (${plan.price})`)}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn ${plan.featured ? 'btn-primary' : 'btn-navy'}`}
                    style={{ width: '100%' }}
                  >
                    <MessageSquare size={16} /> Solicitar {plan.name}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}

/* 3. PLATAFORMAS EDUCATIVAS & MOODLE (/soluciones/moodle) */
export function MoodlePage({ navigate }) {
  return (
    <>
      <PageHero
        navigate={navigate}
        breadcrumb={[
          { label: 'Soluciones', route: '/soluciones' },
          { label: 'Plataformas Moodle & EdTech' },
        ]}
        title="Tu propio Campus Virtual Moodle,"
        highlight="rápido, moderno y 100% institucional."
        subtitle="Especialistas en arquitectura E-Learning para colegios, academias, institutos, universidades y capacitación empresarial (RR.HH. / SST)."
        ctaText="Solicitar Asesoría Personalizada"
        ctaAction={() => navigate('/contacto')}
      />

      <section className="section section-cloud">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Planes Llave en Mano</span>
            <h2>Implementaciones Moodle adaptadas a tu volumen de alumnos</h2>
            <p>
              Olvídate de plataformas genéricas lentas o cobros excesivos por cada estudiante inscrito: el campus es de tu institución.
            </p>
          </div>

          <div className="plans-3-grid">
            {MOODLE_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`plan-card ${plan.featured ? 'plan-featured' : ''}`}
              >
                <div>
                  {plan.badge && <span className="plan-badge">{plan.badge}</span>}
                  <h3>{plan.name}</h3>
                  <div className="plan-capacity">{plan.capacity}</div>
                  <div className="plan-price-row">
                    <span className="plan-price">{plan.price}</span>
                    <span className="plan-billing">Implementación</span>
                  </div>
                  <div className="plan-delivery">{plan.monthly}</div>
                  <p className="plan-desc">{plan.target}</p>

                  <ul className="feature-list">
                    {plan.features.map((f, i) => (
                      <li key={i}>
                        <CheckCircle2
                          size={17}
                          color="#10B981"
                          style={{ flexShrink: 0, marginTop: 3 }}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waPlanLink(`Plataforma Moodle — ${plan.name}`)}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn ${plan.featured ? 'btn-emerald' : 'btn-navy'}`}
                  style={{ width: '100%' }}
                >
                  <MessageSquare size={16} /> Cotizar {plan.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* 4. SISTEMAS CRM & GESTIÓN (/soluciones/crm) */
export function CrmPage({ navigate }) {
  return (
    <>
      <PageHero
        navigate={navigate}
        breadcrumb={[
          { label: 'Soluciones', route: '/soluciones' },
          { label: 'Sistemas CRM & Gestión' },
        ]}
        title="Sistemas listos para ordenar tus ventas,"
        highlight="clientes y seguimiento comercial."
        subtitle="Centraliza tus oportunidades de WhatsApp, web y anuncios en un sistema claro para que ninguna venta o matrícula se pierda por falta de seguimiento."
        ctaText="Solicitar Asesoría Comercial"
        ctaAction={() => navigate('/contacto')}
      />

      <section className="section section-cloud">
        <div className="container">
          <div className="crm-vertical-list">
            {CRM_SYSTEMS.map((sys) => (
              <div key={sys.code} className="crm-detail-card">
                <div>
                  <span className="eyebrow" style={{ marginBottom: 8 }}>
                    {sys.code}
                  </span>
                  <h3 style={{ fontSize: 25, color: '#0A2540', marginBottom: 10 }}>
                    {sys.name}
                  </h3>
                  <p style={{ color: '#475569', marginBottom: 18, maxWidth: 680 }}>
                    {sys.desc}
                  </p>
                  <div className="crm-highlights-grid">
                    {sys.highlights.map((h, i) => (
                      <div key={i} className="crm-bullet">
                        <CheckCircle2 size={17} color="#10B981" style={{ flexShrink: 0 }} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="crm-pricing-side">
                  <div style={{ fontSize: 13, color: '#0891B2', fontWeight: 700 }}>
                    {sys.setup}
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#0A2540', margin: '6px 0 16px' }}>
                    {sys.subscription}
                  </div>
                  <a
                    href={waPlanLink(sys.name)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{ width: '100%', marginBottom: 10 }}
                  >
                    Solicitar Demo por WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-light-border"
                    style={{ width: '100%' }}
                    onClick={() => navigate('/contacto')}
                  >
                    Configurar Propuesta
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* 5. SOFTWARE A MEDIDA (/soluciones/software-a-medida) */
export function SoftwareMedidaPage({ navigate }) {
  return (
    <>
      <PageHero
        navigate={navigate}
        breadcrumb={[
          { label: 'Soluciones', route: '/soluciones' },
          { label: 'Software a Medida' },
        ]}
        title="Un sistema diseñado exactamente para"
        highlight="la forma en que trabaja tu empresa."
        subtitle="Cuando el software enlatado se queda corto, diseñamos y construimos plataformas web e integraciones API adaptadas 100% a tus reglas de negocio."
      />

      <section className="section section-cloud">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Soluciones Operativas</span>
            <h2>¿Qué cuellos de botella podemos resolver?</h2>
            <p>Digitalizamos procesos críticos reduciendo errores humanos y tiempos operativos.</p>
          </div>

          <div className="plans-3-grid">
            {CUSTOM_PROBLEMS.map((prob, idx) => (
              <div key={prob.title} className="step-card">
                <span className="step-num">CASO 0{idx + 1}</span>
                <h4>{prob.title}</h4>
                <p>{prob.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Transparencia Total</span>
            <h2>Sin precios improvisados: construimos por etapas claras</h2>
            <p>Cada módulo entregado genera valor real desde el primer mes.</p>
          </div>

          <div className="plans-3-grid">
            <div className="step-card">
              <span className="step-num">ETAPA 1</span>
              <h4>Nos muestras cómo trabajas hoy</h4>
              <p>Revisamos tus formatos actuales, flujos de aprobación y objetivos en una reunión ejecutiva sin costo.</p>
            </div>
            <div className="step-card">
              <span className="step-num">ETAPA 2</span>
              <h4>Recibes alcance y presupuesto cerrado</h4>
              <p>Documentamos pantallas, módulos, tiempos y costo exacto respaldado por contrato GRUPO DILAS®.</p>
            </div>
            <div className="step-card">
              <span className="step-num">ETAPA 3</span>
              <h4>Entregas iterativas en vivo</h4>
              <p>Avanzamos por sprints revisables en un entorno de pruebas hasta salir a producción con garantía.</p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate('/contacto')}
            >
              Cuéntanos qué sistema necesitas construir <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

/* 6. SOPORTE, CLOUD & MANTENIMIENTO (/soluciones/soporte) */
export function SoportePage({ navigate }) {
  return (
    <>
      <PageHero
        navigate={navigate}
        breadcrumb={[
          { label: 'Soluciones', route: '/soluciones' },
          { label: 'Soporte y Mantenimiento' },
        ]}
        title="Tu plataforma web o educativa,"
        highlight="siempre rápida, segura y en línea."
        subtitle="Nos encargamos de los servidores, copias de seguridad, certificados SSL y actualizaciones técnicas mientras tú te enfocas en dirigir tu negocio."
      />

      <section className="section section-cloud">
        <div className="container">
          <div className="guarantee-strip">
            <ShieldCheck size={34} color="#10B981" style={{ flexShrink: 0 }} />
            <div>
              <h3>Garantía técnica incluida en todos nuestros desarrollos</h3>
              <p>
                Cada página web, campus Moodle o software entregado por <strong>DILAS Soluciones Digitales</strong> incluye entre <strong>30 y 60 días de garantía directa sin costo</strong> ante cualquier ajuste técnico de post-lanzamiento.
              </p>
            </div>
          </div>

          <div className="section-head" style={{ marginTop: 56 }}>
            <span className="eyebrow">Planes de Continuidad Mensual / Anual</span>
            <h2>Elige tu nivel de acompañamiento tecnológico</h2>
          </div>

          <div className="plans-3-grid">
            {SUPPORT_PLANS.map((sp) => (
              <div
                key={sp.name}
                className={`plan-card ${sp.featured ? 'plan-featured' : ''}`}
              >
                <div>
                  {sp.badge && <span className="plan-badge">{sp.badge}</span>}
                  <h3>{sp.name}</h3>
                  <div className="plan-price-row">
                    <span className="plan-price">{sp.price}</span>
                    <span className="plan-billing">{sp.period}</span>
                  </div>
                  <div className="plan-delivery">{sp.annualNote}</div>
                  <p className="plan-desc">{sp.target}</p>
                  <ul className="feature-list">
                    {sp.features.map((f, i) => (
                      <li key={i}>
                        <CheckCircle2 size={17} color="#10B981" style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={waPlanLink(`Soporte — ${sp.name} (${sp.price}${sp.period})`)}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn ${sp.featured ? 'btn-primary' : 'btn-navy'}`}
                  style={{ width: '100%' }}
                >
                  Contratar {sp.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* 7. RESUMEN EJECUTIVO DE PRECIOS (/precios) */
export function PreciosPage({ navigate }) {
  return (
    <>
      <PageHero
        navigate={navigate}
        breadcrumb={[
          { label: 'Soluciones', route: '/soluciones' },
          { label: 'Resumen de Precios' },
        ]}
        title="Resumen transparente de"
        highlight="inversión y planes."
        subtitle="Precios referenciales claros en Soles para cada línea tecnológica. Haz clic en cualquiera para revisar el detalle completo de lo que incluye."
      />

      <section className="section section-cloud">
        <div className="container">
          <div className="price-summary-grid">
            {/* Bloque 1: Páginas Web */}
            <div className="price-directory-card">
              <div className="pd-head">
                <h3>Páginas Web &amp; Tiendas</h3>
                <span className="pd-badge pd-green">✓ PAGO ÚNICO</span>
              </div>
              <div className="pd-rows">
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/paginas-web')}>
                  <span>Landing Page Esencial / Pro</span>
                  <strong>Desde S/ 690 →</strong>
                </button>
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/paginas-web')}>
                  <span>Web Corporativa Multipágina</span>
                  <strong>Desde S/ 1,890 →</strong>
                </button>
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/paginas-web')}>
                  <span>Tienda Virtual / E-Commerce Pro</span>
                  <strong>Desde S/ 3,890 →</strong>
                </button>
              </div>
            </div>

            {/* Bloque 2: Plataformas Moodle */}
            <div className="price-directory-card">
              <div className="pd-head">
                <h3>Plataformas Moodle &amp; EdTech</h3>
                <span className="pd-badge pd-cyan">★ ESPECIALIDAD</span>
              </div>
              <div className="pd-rows">
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/moodle')}>
                  <span>Campus Inicial (Hasta 250 alumnos)</span>
                  <strong>Desde S/ 2,200 →</strong>
                </button>
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/moodle')}>
                  <span>Campus Institucional Pro + Pagos/QR</span>
                  <strong>Desde S/ 4,400 →</strong>
                </button>
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/moodle')}>
                  <span>Campus Corporativo SST / Enterprise</span>
                  <strong>Desde S/ 7,900 →</strong>
                </button>
              </div>
            </div>

            {/* Bloque 3: Sistemas CRM */}
            <div className="price-directory-card">
              <div className="pd-head">
                <h3>Sistemas CRM &amp; Ventas</h3>
                <span className="pd-badge pd-dark">SETUP + PLAN MENSUAL</span>
              </div>
              <div className="pd-rows">
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/crm')}>
                  <span>DILAS CRM Comercial &amp; WhatsApp</span>
                  <strong>Desde S/ 149/mes →</strong>
                </button>
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/crm')}>
                  <span>DILAS CRM Admisión Educativa</span>
                  <strong>Desde S/ 220/mes →</strong>
                </button>
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/crm')}>
                  <span>DILAS Cotizaciones y Cobranzas</span>
                  <strong>Desde S/ 169/mes →</strong>
                </button>
              </div>
            </div>

            {/* Bloque 4: Soporte & Software a Medida */}
            <div className="price-directory-card">
              <div className="pd-head">
                <h3>Continuidad &amp; Software a Medida</h3>
                <span className="pd-badge pd-dark">SLA GARANTIZADO</span>
              </div>
              <div className="pd-rows">
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/soporte')}>
                  <span>Mantenimiento Continuidad Web</span>
                  <strong>S/ 79 al mes →</strong>
                </button>
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/soporte')}>
                  <span>Administración Cloud &amp; Moodle Pro</span>
                  <strong>S/ 249 al mes →</strong>
                </button>
                <button type="button" className="pd-row" onClick={() => navigate('/soluciones/software-a-medida')}>
                  <span>Software Empresarial a Medida</span>
                  <strong>Solicitar cotización →</strong>
                </button>
              </div>
            </div>
          </div>

          <div className="corp-banner" style={{ marginTop: 48 }}>
            <div>
              <h3 style={{ fontSize: 22, marginBottom: 6 }}>¿No estás seguro de qué combinación elegir?</h3>
              <p style={{ color: '#CBD5E1', fontSize: 14.5 }}>
                Armamos paquetes integrales (por ejemplo: <strong>Web Institucional + Aula Moodle + CRM</strong>) con descuento corporativo por implementación conjunta.
              </p>
            </div>
            <button type="button" className="btn btn-emerald" onClick={() => navigate('/contacto')}>
              Armar Paquete Personalizado <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
