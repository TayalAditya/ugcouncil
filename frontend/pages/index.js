import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';

const sections = [
  {
    title: 'Academics',
    href: '/academics',
    eyebrow: 'Academic Structure',
    description: 'Timetables, semester-wise courses, and academic pathways for every undergraduate branch at IIT Mandi.',
  },
  {
    title: 'Projects',
    href: '/projects',
    eyebrow: 'Innovation Showcase',
    description: 'Research, prototypes, and student-built solutions that represent the technical strength of the institute.',
  },
  {
    title: 'Achievements',
    href: '/achievements',
    eyebrow: 'Campus Excellence',
    description: 'Inter IIT cult, sports, and tech meet highlights with the spirit of IIT Mandi’s student community.',
  },
];

const stats = [
  { value: 'UG Council', label: 'Student leadership and support' },
  { value: '6+', label: 'Undergraduate disciplines' },
  { value: '3', label: 'Core focus areas' },
  { value: '24/7', label: 'Campus culture, academics, and service' },
];

export default function HomePage() {
  return (
    <div className="page-shell">
      <Head>
        <title>UG Council | IIT Mandi</title>
        <meta
          name="description"
          content="UG Council at IIT Mandi - academics, projects, achievements, and student support in one professional portal."
        />
      </Head>

      <Navbar />

      <main className="site-main">
        <section className="hero">
          <div className="hero__panel">
            <span className="hero__eyebrow">UG Council at IIT Mandi</span>
            <h1 className="hero__title">
              A polished portal for <span>academics</span>, <span>projects</span>, and <span>student achievements</span>.
            </h1>
            <p className="hero__copy">
              Built for the UG community at IIT Mandi, this platform brings academic timetables, course information,
              project highlights, and Inter IIT accomplishments into one professional and easy-to-navigate space.
            </p>

            <div className="hero__actions">
              <Link className="button" href="/academics">
                Explore Academics
              </Link>
              <Link className="button--ghost" href="/projects">
                View Projects
              </Link>
            </div>

            <div className="hero__stats">
              {stats.map((stat) => (
                <div key={stat.label} className="stat-card">
                  <span className="stat-card__value">{stat.value}</span>
                  <span className="stat-card__label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__visual">
            <img
              className="hero__image"
              src="https://commons.wikimedia.org/wiki/Special:FilePath/IIT_Mandi_Campus_from_Griffon_Peak_Jan_2020_D72_13785.jpg"
              alt="IIT Mandi campus view from Griffon Peak"
            />
            <div className="hero__overlay" />
            <div className="hero__badge">
              <p className="hero__badge-title">IIT Mandi, Himachal Pradesh</p>
              <p className="hero__badge-copy">
                The campus sits in the Himalayas and reflects the institute’s balance of academic rigor, research,
                and student life.
              </p>
            </div>
          </div>
        </section>

        <section className="section-head">
          <div>
            <h2 className="section-title">What the UG Council platform covers</h2>
            <p className="section-subtitle">
              A concise, student-friendly interface that makes it easy to access academic details, project work, and
              achievements from one place.
            </p>
          </div>
        </section>

        <section className="grid-3">
          {sections.map((section) => (
            <Link key={section.title} href={section.href} className="card">
              <p className="card__eyebrow">{section.eyebrow}</p>
              <h3 className="card__title">{section.title}</h3>
              <p className="card__copy">{section.description}</p>
            </Link>
          ))}
        </section>

        <section className="section-head">
          <div>
            <h2 className="section-title">Built for clarity and student trust</h2>
            <p className="section-subtitle">
              The visual system is intentionally formal, campus-oriented, and easy to extend when you connect MongoDB
              data and council updates.
            </p>
          </div>
        </section>

        <section className="grid-2">
          <div className="section-panel">
            <div className="section-head" style={{ marginTop: 0 }}>
              <div>
                <h3 className="section-title" style={{ fontSize: '1.45rem' }}>
                  Council focus areas
                </h3>
                <p className="section-subtitle">
                  Structure, communication, and visibility for every undergraduate student at IIT Mandi.
                </p>
              </div>
            </div>
            <div className="info-row">
              <div className="mini-card">
                <span className="mini-card__label">Academics</span>
                <span className="mini-card__value">Timetable, syllabus, and branch-wise course planning</span>
              </div>
              <div className="mini-card">
                <span className="mini-card__label">Projects</span>
                <span className="mini-card__value">Student innovation, research, and technical showcases</span>
              </div>
              <div className="mini-card">
                <span className="mini-card__label">Achievements</span>
                <span className="mini-card__value">Inter IIT cultural, sports, and technical excellence</span>
              </div>
              <div className="mini-card">
                <span className="mini-card__label">Community</span>
                <span className="mini-card__value">A professional interface for council announcements and updates</span>
              </div>
            </div>
          </div>

          <div className="section-panel">
            <div className="feature-image">
              <img
                src="https://commons.wikimedia.org/wiki/Special:FilePath/IIT_Mandi_South_Campus_from_Griffon_Peak_April_2017_D72_0617.jpg"
                alt="South campus of IIT Mandi from Griffon Peak"
              />
              <div className="feature-image__label">
                South campus view from Griffon Peak, selected to give the homepage a true IIT Mandi identity.
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__inner">
          <div>
            <p className="footer__title">UG Council, IIT Mandi</p>
            <p className="footer__copy">A student-first portal for academics, projects, and achievements.</p>
          </div>
          <div>
            <p className="footer__copy">Designed to feel formal, modern, and ready for production use.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
