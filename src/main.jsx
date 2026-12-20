import React from 'react';
import { createRoot } from 'react-dom/client';
import { FaInstagram, FaYoutube, FaTelegramPlane, FaGlobe, FaExternalLinkAlt } from 'react-icons/fa';
import './style.css';

const links = [
  {
    name: 'YouTube',
    Icon: FaYoutube,
    url: 'https://youtube.com/@elitesmp-uz?si=rFutDHeXxcxUlizu',
    className: 'youtube',
  },
  {
    name: 'Telegram',
    Icon: FaTelegramPlane,
    url: 'https://t.me/McElite_Uz',
    className: 'telegram',
  },
  {
    name: 'Instagram',
    Icon: FaInstagram,
    url: 'https://www.instagram.com/elitesmpuz?hvrq=MXNvazVkdDg5ODVyNQ==',
    className: 'instagram',
  },
  {
    name: 'ELITE SMP sayti',
    Icon: FaGlobe,
    url: 'https://elite-smp.netlify.app/',
    className: 'website',
  },
];

const snowflakes = Array.from({ length: 42 }, (_, i) => ({
  left: `${(i * 43 + 9) % 100}%`,
  delay: `${-(i % 18) * 1.25}s`,
  duration: `${12 + (i % 8) * 1.5}s`,
  size: `${2 + (i % 3)}px`,
  opacity: 0.25 + (i % 4) * 0.12,
}));

function App() {
  return (
    <main className="page">
      <div className="snow" aria-hidden="true">
        {snowflakes.map((flake, i) => (
          <span key={i} style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
          }} />
        ))}
      </div>

      <section className="profile-card">
        <header className="profile">
          <div className="logo-frame">
            <img src="/Logo.svg" alt="ELITE SMP logotipi" className="logo" />
          </div>
          <h1>ELITE SMP</h1>
          <p className="description">
            Minecraft Survival serverimizning barcha rasmiy sahifalari shu yerda.
          </p>
        </header>

        <nav className="quick-links" aria-label="Ijtimoiy tarmoqlar">
          {links.map(({ name, Icon, url, className }) => (
            <a
              key={name}
              className={`quick-link ${className}`}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
            >
              <Icon />
            </a>
          ))}
        </nav>

        <section className="link-list" aria-label="Rasmiy havolalar">
          {links.map(({ name, Icon, url, className }) => (
            <a
              key={name}
              className="social-card"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={`social-icon ${className}`}><Icon /></span>
              <span className="social-name">{name}</span>
              <FaExternalLinkAlt className="external-icon" />
            </a>
          ))}
        </section>

        <footer>❄ ELITE SMP <span>•</span> O‘z o‘rningni top!</footer>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
