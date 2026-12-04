import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import {
  SolucionesHubPage,
  PaginasWebPage,
  MoodlePage,
  CrmPage,
  SoftwareMedidaPage,
  SoportePage,
  PreciosPage,
} from './pages/SolutionsPages';
import {
  PortafolioPage,
  NosotrosPage,
  ContactoPage,
  CondicionesPage,
} from './pages/CorporatePages';

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '') return '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
}

export default function App() {
  const [route, setRoute] = useState(parseHashRoute);
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute) => {
    if (nextRoute === route) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = nextRoute;
  };

  const renderPage = () => {
    switch (route) {
      case '/':
        return (
          <HomePage
            navigate={navigate}
            openAssistant={() => setAssistantOpen(true)}
          />
        );
      case '/soluciones':
        return <SolucionesHubPage navigate={navigate} />;
      case '/soluciones/paginas-web':
        return <PaginasWebPage navigate={navigate} />;
      case '/soluciones/moodle':
        return <MoodlePage navigate={navigate} />;
      case '/soluciones/crm':
        return <CrmPage navigate={navigate} />;
      case '/soluciones/software-a-medida':
        return <SoftwareMedidaPage navigate={navigate} />;
      case '/soluciones/soporte':
        return <SoportePage navigate={navigate} />;
      case '/precios':
        return <PreciosPage navigate={navigate} />;
      case '/portafolio':
        return <PortafolioPage navigate={navigate} />;
      case '/nosotros':
        return <NosotrosPage navigate={navigate} />;
      case '/contacto':
        return <ContactoPage navigate={navigate} />;
      case '/condiciones':
        return <CondicionesPage navigate={navigate} />;
      default:
        return (
          <HomePage
            navigate={navigate}
            openAssistant={() => setAssistantOpen(true)}
          />
        );
    }
  };

  return (
    <Layout
      currentRoute={route}
      navigate={navigate}
      assistantOpen={assistantOpen}
      setAssistantOpen={setAssistantOpen}
    >
      {renderPage()}
    </Layout>
  );
}
