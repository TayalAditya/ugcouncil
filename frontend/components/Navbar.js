import Link from 'next/link';

const links = [
  { href: '/academics', label: 'Academics' },
  { href: '/projects', label: 'Projects' },
  { href: '/achievements', label: 'Achievements' },
];

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand" aria-label="UG Council, IIT Mandi home">
          <img src="/uglogo.png" alt="UG Council logo" className="brand__img" style={{height:72, marginRight:14}} />
          <div className="brand__text">
            <span className="brand__eyebrow">UG Council</span>
            <span className="brand__title">IIT Mandi</span>
            <span className="brand__subtitle">Academics • Projects • Achievements</span>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <span className="nav-cta">Official Student Platform</span>
        </nav>
      </div>
    </header>
  );
}
