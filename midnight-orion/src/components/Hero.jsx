import React from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { ArrowDownRight, Github } from 'lucide-react';
import { IDENTITY } from '../data/portfolio';

const Hero = () => {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
        >
          <h1 className="hero-title">
            Mechatronics, robotics, and autonomous AI systems.
          </h1>

          <p className="hero-lead">
            I’m {IDENTITY.fullName} ({IDENTITY.alias}), founder of {IDENTITY.brand} in Lagos. I design
            embedded hardware, real-time C++ motor controllers, parametric 3D enclosures, and
            AI software agents that ship from bench prototype to working deployment.
          </p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              <span>Explore shipped systems</span>
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Github size={17} aria-hidden="true" />
              <span>View GitHub</span>
            </a>
          </div>

          <div className="hero-meta tabular">
            <span>
              <strong>LASUSTECH</strong>{' '}BEng. Mechatronics
            </span>
            <span>
              <strong>37+</strong>{' '}Hardware &amp; Software Builds
            </span>
            <span>
              <strong>1 kHz</strong>{' '}C++ Spine, Python AI
            </span>
          </div>
        </motion.div>

        <motion.figure
          className="hero-media"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="hero-image-frame">
            <img
              src={IDENTITY.headshot}
              alt="Khalilulah Olamilekan Jimoh (CARLEEL), Mechatronics Engineer and Robotics Architect, portrait"
              width="760"
              height="760"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <figcaption className="media-caption">
            Khalilulah Olamilekan Jimoh (CARLEEL) — Founder &amp; Lead Mechatronics Architect, CARLEELTECH, Lagos.
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
};

export default Hero;
