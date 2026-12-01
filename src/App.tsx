import { useState, useEffect, useCallback } from 'react';
import { Experience } from './components/Experience';
import { CvModal } from './components/CvModal';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toaster } from 'sonner';
import { MatrixRain } from './components/MatrixRain';

export default function App() {
  const [activeSection, setActiveSection] = useState('');
  const [cvOpen, setCvOpen] = useState(false);
  const openCv = useCallback(() => setCvOpen(true), []);
  const closeCv = useCallback(() => setCvOpen(false), []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'experience', 'projects', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-slate-950 text-slate-100">
      <MatrixRain />
      <Toaster position="top-right" richColors />
      <Navbar activeSection={activeSection} onViewCv={openCv} />
      <Hero onViewCv={openCv} />
      <About />
      <Experience />
      <Projects />
      <Education />
      <Contact onViewCv={openCv} />
      <Footer />
      <CvModal open={cvOpen} onClose={closeCv} />
    </div>
  );
}