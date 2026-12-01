import { useState } from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import HeroFabric from './components/HeroFabric';
import About from './components/About';
import Experience from './components/Experience';
import Systems from './components/Systems';
import Skills from './components/Skills';
import CertEdu from './components/CertEdu';
import Writing from './components/Writing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useGraphicsMode } from './hooks/useGraphicsMode';
import { useSceneOwner } from './hooks/useSceneOwner';
import { useScrollAtmosphere } from './hooks/useScrollAtmosphere';

export default function App() {
  const [openSystem, setOpenSystem] = useState(null);
  const [skillFocus, setSkillFocus] = useState(null);
  const graphics = useGraphicsMode();
  const scene = useSceneOwner(true);
  useScrollAtmosphere(true);

  const openNotifications = () => {
    setOpenSystem('notifications');
    document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openSystemFromSkill = (id) => {
    setOpenSystem(id);
    document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openSystemById = (id) => {
    setOpenSystem(id);
    document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <HeroFabric live={graphics === 'webgl'} mode={graphics} phase={scene === 'none' ? 'hero' : scene} />
      <div className="grain-overlay" />
      <div className="pointer-light" aria-hidden="true" />
      <Nav />
      <main className="main-content">
        <Hero onOpenSystem={openNotifications} onOpenSystemById={openSystemById} />
        <About />
        <Skills onFocus={setSkillFocus} onOpenSystem={openSystemFromSkill} />
        <Systems openId={openSystem} onToggle={setOpenSystem} skillFocus={skillFocus} />
        <Experience />
        <CertEdu />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
