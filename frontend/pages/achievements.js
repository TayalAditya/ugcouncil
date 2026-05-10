import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import { fetchJson } from '../lib/api';

export default function Achievements() {
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadAchievements() {
      try {
        const data = await fetchJson('/api/achievements');

        if (active) {
          setAchievements(data);
        }
      } catch (fetchError) {
        if (active) {
          setError('Unable to load achievements from the backend API.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAchievements();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="page-shell">
      <Head>
        <title>Achievements | UG Council, IIT Mandi</title>
      </Head>
      <Navbar />
      <main className="site-main">
        <section className="page-hero">
          <div>
            <h1>Achievements</h1>
            <p>
              A formal showcase of IIT Mandi’s presence in Inter IIT cult, sports, and technical competitions.
            </p>
          </div>
          <div className="page-hero__tag">UG Council • Excellence</div>
        </section>

        <section className="section-head">
          <div>
            <h2 className="section-title">Recent highlights</h2>
            <p className="section-subtitle">
              The backend is the source of truth here, and the page renders each record as stored in MongoDB.
            </p>
          </div>
        </section>

        {loading ? <div className="section-panel">Loading achievements...</div> : null}
        {error ? <div className="section-panel">{error}</div> : null}

        <section className="grid-3">
          {achievements.map((achievement) => (
            <article key={`${achievement.category}-${achievement.achievement}-${achievement.year}`} className="card">
              <p className="card__eyebrow">{achievement.category}</p>
              <h3 className="card__title">{achievement.achievement}</h3>
              <p className="card__copy">Academic year / event cycle: {achievement.year}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
