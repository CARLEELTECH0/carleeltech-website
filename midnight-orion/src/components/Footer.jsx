import React, { useState, useCallback } from 'react';
import { Copy, Check, Mail, ArrowUpRight, Mic } from 'lucide-react';
import { IDENTITY, SOCIAL_PROFILES } from '../data/portfolio';

const Footer = ({ onOpenJimoh }) => {
  const [copiedField, setCopiedField] = useState('');

  const copyText = useCallback(async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const input = document.createElement('input');
      input.value = value;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopiedField(key);
    window.setTimeout(() => {
      setCopiedField((current) => (current === key ? '' : current));
    }, 2200);
  }, []);

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="contact-grid">
          <div>
            <h2 className="contact-title">Build something real together.</h2>
            <p className="contact-lead">
              Available for robotics engineering collaborations, embedded IoT prototyping, AI automation systems, and research partnerships.
            </p>
            <div className="contact-actions">
              <a href={`mailto:${IDENTITY.email}`} className="btn btn-primary">
                <Mail size={16} aria-hidden="true" />
                <span>Send email</span>
              </a>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => copyText(IDENTITY.email, 'email')}
                aria-live="polite"
              >
                {copiedField === 'email' ? (
                  <Check size={16} aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
                <span>{copiedField === 'email' ? 'Copied email' : 'Copy email'}</span>
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={onOpenJimoh}
              >
                <Mic size={16} aria-hidden="true" />
                <span>Talk to JIMOH</span>
              </button>
            </div>
          </div>

          <div className="contact-meta-list">
            <div className="contact-meta-row">
              <span className="contact-meta-label">Email</span>
              <a href={`mailto:${IDENTITY.email}`} className="contact-meta-value">
                {IDENTITY.email}
              </a>
            </div>
            <div className="contact-meta-row">
              <span className="contact-meta-label">WhatsApp / Phone</span>
              <a
                href={IDENTITY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-meta-value tabular"
              >
                {IDENTITY.phoneDisplay}{' '}
                <ArrowUpRight size={14} style={{ display: 'inline', verticalAlign: '-2px' }} aria-hidden="true" />
              </a>
            </div>
            <div className="contact-meta-row" style={{ borderBottom: 'none', paddingBottom: 0 }}>
              <span className="contact-meta-label">Discord</span>
              <button
                type="button"
                className="discord-copy-btn mono"
                onClick={() => copyText(IDENTITY.discordHandle, 'discord')}
                aria-live="polite"
              >
                <span>{copiedField === 'discord' ? 'Copied: ' : ''}{IDENTITY.discordHandle}</span>
                {copiedField === 'discord' ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="social-grid" aria-label="Verified social profiles">
          {SOCIAL_PROFILES.map((profile) => (
            <a
              key={profile.label}
              href={profile.url}
              target="_blank"
              rel="me noopener noreferrer"
              className="social-link-card"
            >
              <div className="social-link-meta">
                <span className="social-link-label">{profile.label}</span>
                <span className="social-link-handle">{profile.handle}</span>
              </div>
              <ArrowUpRight size={15} className="social-link-arrow" aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="footer-bottom">
          <p>© 2026 {IDENTITY.brand} — {IDENTITY.fullName}. Lagos, Nigeria.</p>
          <p>{IDENTITY.education}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
