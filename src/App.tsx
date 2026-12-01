import { useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { useRoute, setNavigate, type Route } from '@/lib/router';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Services } from '@/pages/Services';
import { Portfolio } from '@/pages/Portfolio';
import { Contact } from '@/pages/Contact';

const titles: Record<Route, { title: string; description: string }> = {
  home: {
    title: 'Uzono Vistuals — Creative Ideas. Extraordinary Visuals.',
    description:
      'Uzono Vistuals is a multimedia creative studio in Nigeria delivering 3D visualization, brand identity, motion graphics, and website design for brands, businesses, and individuals.',
  },
  about: {
    title: 'About Us — Uzono Vistuals',
    description:
      'Meet Uzono Vistuals: a multimedia creative studio combining design, technology, and storytelling to create impactful digital experiences.',
  },
  services: {
    title: 'Services — Uzono Vistuals',
    description:
      '3D modelling and architectural visualization, rendering, graphic design, brand identity, video editing and motion graphics, web design, and multimedia production.',
  },
  portfolio: {
    title: 'Portfolio — Uzono Vistuals',
    description:
      'Explore Uzono Vistuals concept projects across 3D visualization, product rendering, brand identity, motion graphics, and web design.',
  },
  contact: {
    title: 'Contact — Uzono Vistuals',
    description: 'Start a project with Uzono Vistuals. Based in Nigeria — send us a message and let’s create something extraordinary.',
  },
};

const pages: Record<Route, React.ReactNode> = {
  home: <Home />,
  about: <About />,
  services: <Services />,
  portfolio: <Portfolio />,
  contact: <Contact />,
};

function App() {
  const { route, setRoute, setHash } = useRoute();

  useEffect(() => {
    setNavigate((to: string) => {
      window.history.pushState(
        null,
        '',
        to === '/' ? '/' : `/${to.replace(/^\//, '')}`
      );
      const segment = to === '/' ? 'home' : to.replace(/^\//, '').split('#')[0];
      setRoute(segment as Route);
      setHash(to.includes('#') ? `#${to.split('#')[1]}` : '');
    });
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <title>{titles[route].title}</title>
      <meta name="description" content={titles[route].description} />
      <Navbar route={route} />
      <main key={route} className="flex-1">
        {pages[route]}
      </main>
      <Footer />
    </div>
  );
}

export default App;
