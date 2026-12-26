import { FaFacebookF, FaGithub, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import { SiFiverr } from 'react-icons/si'
import { goTo } from '../navigate'
import Logo from './Logo'

const links = {
  Resources: [
    { label: 'Home',       href: '#home' },
    { label: 'Projects',   href: '#projects' },
    { label: 'About',      href: '#about' },
    { label: 'Contact',    href: '#contact' },
  ],
  'Follow Us': [
    { label: 'GitHub',     href: 'https://github.com/JunaidKhanNiazii' },
    { label: 'LinkedIn',   href: 'https://www.linkedin.com/in/junaidameerkhan/' },
    { label: 'Facebook',   href: 'https://www.facebook.com/profile.php?id=100090766395497' },
    { label: 'YouTube',    href: 'https://www.youtube.com/@jdseller' },
    { label: 'Fiverr',     href: 'https://www.fiverr.com/users/junaiddevpro/' },
  ],
  Legal: [
    { label: 'Privacy Policy',     href: '#privacy' },
    { label: 'Terms & Conditions', href: '#terms' },
  ],
}

const socials = [
  { Icon: FaGithub,     href: 'https://github.com/JunaidKhanNiazii',                 label: 'GitHub'   },
  { Icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/junaidameerkhan/',         label: 'LinkedIn' },
  { Icon: FaFacebookF,  href: 'https://www.facebook.com/profile.php?id=100090766395497', label: 'Facebook' },
  { Icon: FaYoutube,    href: 'https://www.youtube.com/@jdseller',                    label: 'YouTube'  },
  { Icon: SiFiverr,     href: 'https://www.fiverr.com/users/junaiddevpro/',           label: 'Fiverr'   },
]

const scrollTo = (href) => goTo(href.slice(1))

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{ backgroundColor: 'var(--site-bg)', borderTop: '1px solid var(--site-line)' }}>
      <div style={{ maxWidth: '75rem', margin: '0 auto', padding: '2.5rem 1.5rem 2rem' }}>

        {/* Top row */}
        <div className="footer-top">
          {/* Brand */}
          <div style={{ marginBottom: '1.5rem' }}>
            <a href="#home" onClick={e => { e.preventDefault(); scrollTo('#home') }}
              style={{ textDecoration: 'none', color: 'var(--site-text)' }}>
              <Logo />
            </a>
            <p style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: 'var(--site-muted)', maxWidth: '18rem', lineHeight: 1.6 }}>
              Full-Stack Developer & AI Engineer based in Lahore, Pakistan. Building intelligent, scalable web solutions.
            </p>
          </div>

          {/* Link columns */}
          <div className="footer-links">
            {Object.entries(links).map(([heading, items]) => (
              <div key={heading}>
                <h2 style={{ marginBottom: '1.25rem', fontSize: '0.8rem', fontWeight: 700, color: 'var(--site-text)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  {heading}
                </h2>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {items.map(({ label, href }) => (
                    <li key={label}>
                      <a href={href}
                        onClick={e => { if (href.startsWith('#')) { e.preventDefault(); scrollTo(href) } }}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        style={{ fontSize: '0.875rem', color: 'var(--site-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseEnter={e => e.target.style.color = 'var(--site-text)'}
                        onMouseLeave={e => e.target.style.color = 'var(--site-muted)'}>
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid var(--site-line)' }} />

        {/* Bottom row */}
        <div className="footer-bottom">
          <span style={{ fontSize: '0.875rem', color: 'var(--site-muted)' }}>
            © {year}{' '}
            <a href="#home" onClick={e => { e.preventDefault(); scrollTo('#home') }}
              style={{ color: 'var(--site-muted)', textDecoration: 'none' }}
              onMouseEnter={e => e.target.style.color = 'var(--site-text)'}
              onMouseLeave={e => e.target.style.color = 'var(--site-muted)'}>
              Junaid Ameer Khan™
            </a>. All Rights Reserved.
          </span>

          {/* Social icons */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} aria-label={label}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                style={{ color: 'var(--site-muted)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--site-text)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--site-muted)'}>
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .footer-top {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .footer-links {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }
        .footer-bottom {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        @media (min-width: 640px) {
          .footer-links { grid-template-columns: repeat(3, 1fr); }
          .footer-bottom { flex-direction: row; align-items: center; justify-content: space-between; }
          .footer-bottom > div { margin-top: 0 !important; }
        }
        @media (min-width: 768px) {
          .footer-top { flex-direction: row; justify-content: space-between; }
        }
      `}</style>
    </footer>
  )
}
