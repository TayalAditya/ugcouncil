import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import { fetchJson } from '../lib/api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadProjects() {
      try {
        const data = await fetchJson('/api/projects');

        if (active) {
          setProjects(data);
        }
      } catch (fetchError) {
        if (active) {
          setError('Unable to load projects from the backend API.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="page-shell">
      <Head>
        <title>Projects | UG Council, IIT Mandi</title>
      </Head>
      <Navbar />
      <main className="site-main">
        <section className="page-hero">
          <div>
            <h1>Projects</h1>
            <p>
              A polished showcase of IIT Mandi student initiatives, research work, and technical contributions.
            </p>
          </div>
          <div className="page-hero__tag">UG Council • Innovation</div>
        </section>

        <section className="section-head">
          <div>
            <h2 className="section-title">Representative project categories</h2>
            <p className="section-subtitle">
              These cards are populated from your backend API and can be expanded with richer project metadata later.
            </p>
          </div>
        </section>

        {loading ? <div className="section-panel">Loading projects...</div> : null}
        {error ? <div className="section-panel">{error}</div> : null}

        <section className="grid-3">
          {projects.map((project) => (
            <article key={project.title} className="card">
              <p className="card__eyebrow">Student project</p>
              <h3 className="card__title">{project.title}</h3>
              <p className="card__copy">{project.description}</p>
              <ul className="card__list">
                {project.teamMembers.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
