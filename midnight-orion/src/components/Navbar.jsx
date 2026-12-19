import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, Mic } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';

const NAV_LINKS = [
  { name: 'Work', href: '#work' },
  { name: 'Architecture', href: '#architecture' },
  { name: 'Domains', href: '#domains' },
  { name: 'Ecosystem', href: '#ecosystem' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ onOpenJimoh }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleJimohClick = useCallback(() => {
    setMobileOpen(false);
    onOpenJimoh();
  }, [onOpenJimoh]);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Primary navigation">
        <div className="container nav-inner">
          <a href="#top" className="brand" aria-label={`${IDENTITY.brand} home`}>
            <img
              src="/logo-mark.png"
              alt="CARLEELTECH emblem"
              className="brand-mark"
              width="36"
              height="20"
              decoding="async"
            />
            <span className="brand-name">{IDENTITY.brand}</span>
          </a>

          <div className="nav-links">
            {NAV_LINKS.map((link) => (
              <a key={link.name} href={link.href}>
                {link.name}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-ghost btn-jimoh-desktop"
              onClick={handleJimohClick}
            >
              <Mic size={16} aria-hidden="true" />
              <span>Talk to JIMOH</span>
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <div className="mobile-drawer-links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={handleJimohClick}
          >
            <Mic size={16} aria-hidden="true" />
            <span>Talk to JIMOH</span>
          </button>
        </div>
      )}
    </>
  );
};

export default Navbar;
