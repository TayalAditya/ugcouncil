import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import { fetchJson } from '../lib/api';

const branchCards = [
  { branch: 'Computer Science & Engineering', note: 'Timetables, programming foundations, and systems courses' },
  { branch: 'Electrical Engineering', note: 'Circuit theory, digital systems, and hardware fundamentals' },
  { branch: 'Mechanical Engineering', note: 'Thermal sciences, design, manufacturing, and workshops' },
  { branch: 'Civil Engineering', note: 'Structures, fluids, surveying, and infrastructure studies' },
  { branch: 'Engineering Physics', note: 'Applied mathematics, quantum mechanics, and lab courses' },
  { branch: 'Mathematics & Computing', note: 'Theory, algorithms, analytics, and problem-solving depth' },
];

const academicHighlights = [
  'Branch-wise course visibility for every semester',
  'Clear structure for timetable planning and registration',
  'Support for council announcements and academic reminders',
  'Designed to scale with MongoDB-backed academic records',
];

export default function Academics() {
  const [timetables, setTimetables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadAcademics() {
      try {
        const data = await fetchJson('/api/academics');

        if (!active) {
          return;
        }

        setTimetables(data);
      } catch (fetchError) {
        if (active) {
          setError('Unable to load academics from the backend API.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadAcademics();

    return () => {
      active = false;
    };
  }, []);

  const branches = timetables.reduce((accumulator, item) => {
    if (!accumulator[item.branch]) {
      accumulator[item.branch] = [];
    }

    accumulator[item.branch].push(item);
    return accumulator;
  }, {});

  return (
    <div className="page-shell">
      <Head>
        <title>Academics | UG Council, IIT Mandi</title>
      </Head>
      <Navbar />
      <main className="site-main">
        <section className="page-hero">
          <div>
            <h1>Academics</h1>
            <p>
              A clean academic hub for UG students at IIT Mandi, covering timetables, semester-wise courses, and
              branch-level guidance.
            </p>
          </div>
          <div className="page-hero__tag">UG Council • Academic Planning</div>
        </section>

        <section className="section-head">
          <div>
            <h2 className="section-title">What students can track here</h2>
            <p className="section-subtitle">
              Live academic records are loaded from the backend and grouped by branch and semester.
            </p>
          </div>
        </section>

        <section className="grid-2">
          <div className="section-panel">
            <div className="card__eyebrow">Academic highlights</div>
            <ul className="card__list">
              {academicHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="section-panel">
            <div className="card__eyebrow">Academic identity</div>
            <h3 className="card__title">Built for a serious UG audience</h3>
            <p className="card__copy">
              The frontend reads from the Express API, which in turn reads from MongoDB. That keeps the database off the browser.
            </p>
            <div className="info-row" style={{ marginTop: '1rem' }}>
              <div className="mini-card">
                <span className="mini-card__label">Timetable</span>
                <span className="mini-card__value">Weekly slots and class planning</span>
              </div>
              <div className="mini-card">
                <span className="mini-card__label">Course map</span>
                <span className="mini-card__value">Semester-wise academic structure</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-head">
          <div>
            <h2 className="section-title">Branch-wise timetables</h2>
            <p className="section-subtitle">
              Each card below is pulled from your local backend at runtime.
            </p>
          </div>
        </section>

        {loading ? <div className="section-panel">Loading academics...</div> : null}
        {error ? <div className="section-panel">{error}</div> : null}

        <section className="grid-3">
          {Object.entries(branches).map(([branch, semesters]) => (
            <article key={branch} className="card">
              <p className="card__eyebrow">UG Program</p>
              <h3 className="card__title">{branch}</h3>
              <p className="card__copy">{semesters.length} semesters loaded from MongoDB.</p>
              <ul className="card__list">
                {semesters.map((semester) => (
                  <li key={`${branch}-${semester.semester}`}>
                    Semester {semester.semester}: {semester.courses.join(', ')}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
