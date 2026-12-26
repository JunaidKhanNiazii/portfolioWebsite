import { useEffect, useState } from 'react'
import profileImage from '/junaid-ameer-khan.jpg'
import resumePDF from '../resume/junaidResume.pdf'
import { FaGithub, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import { SiFiverr } from 'react-icons/si'

const socials = [
  { href: 'https://github.com/JunaidKhanNiazii',                  label: 'GitHub',   Icon: FaGithub },
  { href: 'https://www.linkedin.com/in/junaidameerkhan/',          label: 'LinkedIn', Icon: FaLinkedinIn },
  { href: 'https://www.youtube.com/@jdseller',                     label: 'YouTube',  Icon: FaYoutube },
  { href: 'https://www.fiverr.com/users/junaiddevpro/',            label: 'Fiverr',   Icon: SiFiverr },
]

export default function Home() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80)
    return () => clearTimeout(t)
  }, [])

  const handleDownload = () => {
    const a = document.createElement('a')
    a.href = resumePDF
    a.download = 'Junaid_Ameer_Khan_Resume.pdf'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <section id="home" style={{
      minHeight: '100vh',
      backgroundColor: 'var(--site-bg)', transition: 'background-color 0.3s',
      display: 'flex',
      alignItems: 'center',
      padding: '6rem 0 3rem',
      overflow: 'hidden',
      position: 'relative',
    }}>

      {/* Subtle radial glow behind image */}
      <div style={{
        position: 'absolute',
        right: '15%',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '520px',
        height: '520px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, hsl(217,80%,30%) 0%, transparent 70%)',
        opacity: 0.18,
        pointerEvents: 'none',
      }} />

      {/* Social icons — right edge, desktop always visible, mobile visible too */}
      <div className="banner-socials" style={{
        position: 'absolute',
        right: '1.5rem',
        top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        zIndex: 10,
        visibility: 'hidden',
      }}>
        <span style={{ width: '1.5px', height: '3rem', backgroundColor: 'var(--hero-line)' }} />
        {socials.map(({ href, label, Icon }, i) => (
          <a key={label} href={href} title={label}
            target="_blank" rel="noopener noreferrer"
            className="social-icon-link"
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--hero-icon)', textDecoration: 'none',
              transition: 'color 0.2s, transform 0.2s',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateX(0)' : 'translateX(20px)',
              transitionDelay: `${0.6 + i * 0.1}s`,
            }}
          >
            <Icon size={16} />
          </a>
        ))}
        <span style={{ width: '1.5px', height: '3rem', backgroundColor: 'var(--hero-line)' }} />
      </div>

      <div style={{ maxWidth: '75rem', margin: '0 auto', padding: '0 4rem 0 1.5rem', width: '100%' }}>
        <div className="banner-grid" style={{
          display: 'grid',
          alignItems: 'center',
          rowGap: '3rem',
          columnGap: '2rem',
        }}>

          {/* ── Left: text ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Pill badge */}
            <div className="badge-wrap" style={{ display: 'flex' }}>
            <span style={{
              padding: '0.3rem 1rem',
              borderRadius: '3rem',
              border: '1px solid var(--hero-pill)',
              color: 'var(--hero-accent)',
              fontSize: '0.8rem',
              fontWeight: 500,
              letterSpacing: '0.05em',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
              transitionDelay: '0.1s',
            }}>
              👋 Available for work
            </span>
            </div>

            <h1 style={{
              fontFamily: 'inherit',
              fontSize: 'clamp(2.65rem, 6vw, 4rem)',
              fontWeight: 700,
              lineHeight: 1.15,
              color: 'var(--site-text)',
              margin: 0,
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
              transitionDelay: '0.2s',
            }}>
              Building Intelligent<br />Solutions & Scalable<br />Web Apps
            </h1>

            <p style={{
              fontSize: '1rem',
              lineHeight: 1.6,
              color: 'var(--hero-body)',
              maxWidth: '28rem',
              margin: 0,
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
              transitionDelay: '0.35s',
            }}>
              Full-Stack Developer & AI Engineer passionate about crafting smart, scalable applications — from clean front-end interfaces to intelligent back-end systems.
            </p>

            <div className="btn-row" style={{
              display: 'flex', gap: '1rem', flexWrap: 'wrap',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(16px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
              transitionDelay: '0.45s',
            }}>
              <button
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                style={btnDark}
              >
                View My Work &nbsp;→
              </button>
              <button onClick={handleDownload} style={btnPrimary}>
                Download CV
              </button>
            </div>

            {/* Inline social row — mobile only */}
            <div className="mobile-socials" style={{
              display: 'flex', gap: '1.25rem', flexWrap: 'wrap',
              opacity: visible ? 1 : 0,
              transition: 'opacity 0.6s ease',
              transitionDelay: '0.55s',
            }}>
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} title={label}
                  target="_blank" rel="noopener noreferrer"
                  style={{ color: 'var(--hero-icon)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--hero-accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--hero-icon)'}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: image inside circle ── */}
          <div className="banner-image-wrap" style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            opacity: visible ? 1 : 0,
            transform: visible ? 'scale(1)' : 'scale(0.92)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
            transitionDelay: '0.3s',
            order: 2,
          }}>
            {/* Rotating ring */}
            <div style={{
              position: 'absolute',
              width: '440px',
              height: '440px',
              borderRadius: '50%',
              border: '2px dashed var(--hero-ring)',
              animation: 'spin-slow 18s linear infinite',
            }} />
            <div style={{
              position: 'absolute',
              width: '420px',
              height: '420px',
              borderRadius: '50%',
              backgroundColor: 'var(--hero-disc)',
            }} />
            <img
              src={profileImage}
              alt="Junaid Ameer Khan - Full-Stack Developer & AI Engineer"
              title="Junaid Ameer Khan - Full-Stack Developer & AI Engineer"
              loading="eager"
              fetchPriority="high"
              style={{
                position: 'relative',
                width: '380px',
                height: '380px',
                objectFit: 'cover',
                objectPosition: 'top center',
                borderRadius: '50%',
                display: 'block',
              }}
            />
          </div>

        </div>
      </div>

      <style>{`
        /* ── MOBILE (default) ── */
        .banner-grid {
          grid-template-columns: 1fr;
          text-align: center;
        }

        /* badge centered */
        .badge-wrap { justify-content: center; }

        /* heading smaller & centered */
        .banner-grid h1 {
          font-size: clamp(1.6rem, 7vw, 2.4rem) !important;
          text-align: center;
        }

        /* description centered */
        .banner-grid p {
          text-align: center;
          margin-left: auto !important;
          margin-right: auto !important;
        }

        /* buttons row centered */
        .btn-row { justify-content: center !important; }

        /* hide desktop side socials, show mobile inline socials */
        .banner-socials { visibility: visible !important; }
        .mobile-socials { display: none !important; }

        /* image centered & smaller */
        .banner-image-wrap {
          justify-content: center;
        }
        .banner-image-wrap img              { width: 200px !important; height: 200px !important; }
        .banner-image-wrap > div:nth-child(1){ width: 230px !important; height: 230px !important; }
        .banner-image-wrap > div:nth-child(2){ width: 218px !important; height: 218px !important; }

        /* ── DESKTOP 768px+ ── */
        @media (min-width: 768px) {
          .banner-grid {
            grid-template-columns: 1fr 1fr;
            text-align: left;
            margin-top: 2rem;
          }
          .badge-wrap { justify-content: flex-start; }
          .banner-grid h1 { font-size: clamp(2rem, 4vw, 4rem) !important; text-align: left; }
          .banner-grid p  { text-align: left; margin-left: 0 !important; margin-right: 0 !important; }
          .btn-row { justify-content: flex-start !important; }
          .mobile-socials { justify-content: flex-start; }
          .banner-image-wrap img              { width: 280px !important; height: 280px !important; }
          .banner-image-wrap > div:nth-child(1){ width: 310px !important; height: 310px !important; }
          .banner-image-wrap > div:nth-child(2){ width: 298px !important; height: 298px !important; }
        }

        /* ── DESKTOP 1024px+ ── */
        @media (min-width: 1024px) {
          .banner-grid { grid-template-columns: 1fr max-content; column-gap: 4rem; }
          .banner-socials { visibility: visible !important; }
          .banner-grid h1 { font-size: clamp(2.65rem, 6vw, 4rem) !important; }
          .banner-image-wrap img              { width: 380px !important; height: 380px !important; }
          .banner-image-wrap > div:nth-child(1){ width: 440px !important; height: 440px !important; }
          .banner-image-wrap > div:nth-child(2){ width: 420px !important; height: 420px !important; }
          .mobile-socials { display: none !important; }
        }

        .social-icon-link:hover { color: var(--hero-accent) !important; transform: scale(1.2) !important; }
        @keyframes spin-slow { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  )
}

const btnDark = {
  display: 'inline-flex', alignItems: 'center',
  fontFamily: 'inherit', fontSize: '1rem', fontWeight: 500,
  color: 'var(--site-text)',
  backgroundColor: 'var(--hero-btn)',
  padding: '0.55rem 1.4rem', borderRadius: '3rem',
  border: 'none', cursor: 'pointer',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,.3)',
  transition: 'all 0.25s ease',
  whiteSpace: 'nowrap',
}

const btnPrimary = {
  display: 'inline-flex', alignItems: 'center',
  fontFamily: 'inherit', fontSize: '1rem', fontWeight: 500,
  color: '#fff',
  backgroundColor: 'hsl(217,80%,55%)',
  padding: '0.55rem 1.4rem', borderRadius: '3rem',
  border: 'none', cursor: 'pointer',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,.3)',
  transition: 'all 0.25s ease',
  whiteSpace: 'nowrap',
}
