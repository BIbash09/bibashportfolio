import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { HiCode, HiExternalLink, HiArrowRight } from 'react-icons/hi';
import { projects } from '../data/projects';
import './Projects.css';

// Show only findings you have actually written (hide TODO placeholders).
const realFindings = p => (p.findings || []).filter(f => !f.startsWith('TODO'));

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <motion.div
          ref={ref}
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="section-label">Projects</p>
          <h2 className="section-title">
            Selected work with<br />
            <span className="gradient-text">clear outcomes</span>
          </h2>
          <p className="section-subtitle">
            Verifiable academic and technical projects across analytics, dashboards, and development.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((p, i) => {
            const findings = realFindings(p);
            return (
              <motion.div
                key={p.slug}
                className="proj-card card"
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, ease: 'easeOut', delay: 0.05 + i * 0.05 }}
              >
                <span className="proj-type">{p.type}</span>

                <h3 className="proj-title">
                  <Link to={`/projects/${p.slug}`} className="proj-title-link">
                    {p.title}
                  </Link>
                </h3>

                <p className="proj-desc">{p.summary}</p>

                {findings.length > 0 && (
                  <p className="proj-finding">
                    <strong>Key finding:</strong> {findings[0]}
                  </p>
                )}

                <div className="proj-tags">
                  {p.tools.map(t => <span key={t} className="proj-tag">{t}</span>)}
                </div>

                <div className="proj-links">
                  <Link to={`/projects/${p.slug}`} className="proj-link">
                    Read case study <HiArrowRight />
                  </Link>
                  {p.links?.live && (
                    <a href={p.links.live} className="proj-link" target="_blank" rel="noopener noreferrer">
                      <HiExternalLink /> View Live
                    </a>
                  )}
                  {p.links?.repo && (
                    <a href={p.links.repo} className="proj-link" target="_blank" rel="noopener noreferrer">
                      <HiCode /> Repository
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}