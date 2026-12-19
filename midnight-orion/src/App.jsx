import React, { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FarmOSShowcase from './components/FarmOSShowcase';
import Projects from './components/Projects';
import Robotics from './components/Robotics';
import Services from './components/Services';
import Ecosystem from './components/Ecosystem';
import Footer from './components/Footer';
import Jimoh from './components/Jimoh';

function App() {
  const [notice, setNotice] = useState('');

  const showNotice = useCallback((message) => {
    setNotice(message);
    window.setTimeout(() => {
      setNotice((current) => (current === message ? '' : current));
    }, 3200);
  }, []);

  const handleOpenJimoh = useCallback(() => {
    const widget = document.querySelector('elevenlabs-convai');
    if (widget && widget.shadowRoot) {
      const trigger = widget.shadowRoot.querySelector('button');
      if (trigger) {
        trigger.click();
        return;
      }
    }
    showNotice('Use the JIMOH voice button in the bottom-right corner once it loads.');
  }, [showNotice]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Navbar onOpenJimoh={handleOpenJimoh} />

        <main>
          <Hero />
          <FarmOSShowcase />
          <Projects />
          <Robotics />
          <Services />
          <Ecosystem />
        </main>

        <Footer onOpenJimoh={handleOpenJimoh} />
        <Jimoh />

        {notice && (
          <div className="status-notice" role="status" aria-live="polite">
            {notice}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
