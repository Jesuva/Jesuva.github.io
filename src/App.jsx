import { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import HeroFabric from './components/HeroFabric';
import About from './components/About';
import Experience from './components/Experience';
import Systems from './components/Systems';
import Skills from './components/Skills';
import Writing from './components/Writing';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [openSystem, setOpenSystem] = useState(null);
  const [skillFocus, setSkillFocus] = useState(null);

  const openNotifications = () => {
    setOpenSystem('notifications');
    document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <HeroFabric />
      <div className="grain-overlay" />
      <Nav />
      <main className="main-content">
        <Hero onOpenSystem={openNotifications} />
        <About />
        <Systems openId={openSystem} onToggle={setOpenSystem} skillFocus={skillFocus} />
        <Experience />
        <Writing />
        <Skills onFocus={setSkillFocus} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
