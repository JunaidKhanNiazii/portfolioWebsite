import { useState, useEffect } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { FaGithub } from 'react-icons/fa'
import { FiExternalLink } from 'react-icons/fi'
import { db } from '../firebase'
import { useTheme } from '../context/ThemeContext'
import { categoryLabel, getCategory, parseDescription, siteLinkLabel, sortProjects } from '../projectUtils'
import Footer from './Footer'
import ProjectCard from './ProjectCard'
import './projects.css'

const A = 'hsl(217,80%,55%)'

// Navbar that navigates back to main site sections
function DetailNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const goTo = (section) => {
    window.location.hash = ''
    setMenuOpen(false)
    // small delay so App re-renders the main page first
    setTimeout(() => {
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' })
    }, 80)
  }

  const navItems = [
    { id: 'home',     label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'about',    label: 'About' },
    { id: 'contact',  label: 'Contact' },
  ]

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, zIndex: 100, width: '100%',
        transition: 'background 0.35s ease, box-shadow 0.35s ease',
        backgroundColor: 'hsl(240,10%,6%)',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,.3)',
      }}>
        <nav style={{ display: 'flex', alignItems: 'center', height: '4rem', maxWidth: '75rem', margin: '0 auto', padding: '0 1.5rem' }}>
          {/* Burger mobile */}
          <button onClick={() => setMenuOpen(p => !p)} aria-label="Toggle menu" className="burger-btn-d"
            style={{ display: 'none', order: -1, position: 'relative', zIndex: 10, width: '1.5rem', height: '1rem', background: 'none', border: 'none', padding: 0, cursor: 'pointer', flexShrink: 0 }}>
            <span style={{ ...line, top: 0, transform: menuOpen ? 'rotate(135deg)' : 'none', marginTop: menuOpen ? '0.5rem' : 0 }} />
            <span style={{ ...line, top: '0.5rem', width: menuOpen ? '100%' : '70%', opacity: menuOpen ? 0 : 1 }} />
            <span style={{ ...line, top: menuOpen ? '0.5rem' : '1rem', transform: menuOpen ? 'rotate(-135deg)' : 'none' }} />
          </button>

          {/* Brand */}
          <button onClick={() => goTo('home')} className="brand-d" style={{ fontSize: '1.5rem', fontWeight: 700, textTransform: 'uppercase', color: '#fff', background: 'none', border: 'none', cursor: 'pointer', letterSpacing: '0.05em', fontFamily: 'inherit' }}>
            Portfolio
          </button>

          {/* Desktop nav */}
          <div className="desktop-nav-d" style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0, padding: 0 }}>
              {navItems.map(item => (
                <li key={item.id}>
                  <button onClick={() => goTo(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: 500, color: 'hsl(220,12%,98%)', fontFamily: 'inherit', padding: 0 }}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <button onClick={() => goTo('contact')} style={{ fontSize: '1rem', fontWeight: 500, fontFamily: 'inherit', color: '#fff', backgroundColor: A, padding: '0.45rem 1.25rem', borderRadius: '3rem', border: 'none', cursor: 'pointer' }}>
              Discover
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <div className="mobile-nav-d" style={{ position: 'fixed', top: menuOpen ? 0 : '-100%', left: 0, width: '100%', paddingBlock: '5rem 2rem', backgroundColor: 'hsl(240,10%,6%)', boxShadow: '0 4px 6px -1px rgba(0,0,0,.3)', transition: 'top 0.3s ease', zIndex: 9 }}>
          <ul style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', listStyle: 'none', margin: 0, padding: 0 }}>
            {navItems.map(item => (
              <li key={item.id}>
                <button onClick={() => goTo(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', fontWeight: 500, color: 'hsl(220,12%,98%)', textTransform: 'uppercase', fontFamily: 'inherit' }}>
                  {item.label}
                </button>
              </li>
            ))}
            <li>
              <button onClick={() => goTo('contact')} style={{ fontSize: '1rem', fontWeight: 500, fontFamily: 'inherit', color: '#fff', backgroundColor: A, padding: '0.45rem 1.25rem', borderRadius: '3rem', border: 'none', cursor: 'pointer' }}>
                Discover
              </button>
            </li>
          </ul>
        </div>
      </header>

      {menuOpen && <div onClick={() => setMenuOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 8, backgroundColor: 'rgba(0,0,0,0.5)' }} />}

      <style>{`
        @media(max-width:767px){ .burger-btn-d { display:block !important; } .brand-d { margin-left:1rem; } .desktop-nav-d { display:none !important; } }
        @media(min-width:768px){ .mobile-nav-d { display:none !important; } }
      `}</style>
    </>
  )
}

const line = { position: 'absolute', left: 0, display: 'block', width: '100%', height: '2px', backgroundColor: 'hsl(220,12%,98%)', transition: 'all 0.25s ease' }

export default function ProjectDetailPage({ projectId, onBack }) {
  const { theme } = useTheme()
  const [projects, setProjects] = useState([])
  const [loading, setLoading]   = useState(true)
  const [imgIdx, setImgIdx]     = useState(0)

  useEffect(() => {
    getDocs(collection(db, 'projects'))
      .then(snap => setProjects(sortProjects(snap.docs.map(d => ({ id: d.id, ...d.data() })))))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const project = projects.find(p => p.id === projectId)

  return (
    <div className={`pj pj-detail ${theme === 'dark' ? 'pj--dark' : ''}`}>
      <DetailNavbar />

      {!project && (
        <div className="pj-wrap pj-detail-main pj-note" style={{ minHeight: '70vh' }}>
          {loading ? <p>Loading project…</p> : (
            <>
              <p style={{ marginBottom: '1.25rem' }}>This project could not be found.</p>
              <button type="button" className="pj-btn" onClick={onBack}>Back to projects</button>
            </>
          )}
        </div>
      )}

      {project && (
        <ProjectContent project={project} projects={projects} imgIdx={imgIdx} setImgIdx={setImgIdx} onBack={onBack} />
      )}

      <Footer />
    </div>
  )
}

function ProjectContent({ project, projects, imgIdx, setImgIdx, onBack }) {
  const { title, description, githubLink, websiteLink } = project
  const tags     = project.tags || []
  const features = project.features || []
  const sections = parseDescription(project.detailedDescription)
  const images   = project.images?.length
    ? project.images
    : project.imageUrl ? [{ url: project.imageUrl, caption: '' }] : []
  const image = images[imgIdx]

  // Same category first, then the rest
  const others  = projects.filter(p => p.id !== project.id)
  const related = [
    ...others.filter(p => getCategory(p) === getCategory(project)),
    ...others.filter(p => getCategory(p) !== getCategory(project)),
  ].slice(0, 3)

  return (
    <>
      <main className="pj-wrap pj-detail-main">
        <button type="button" className="pj-back" onClick={onBack}>← All projects</button>

        <header>
          <p className="pj-cat">{categoryLabel(project)}</p>
          <h1>{title}</h1>
          <p className="pj-summary">{description}</p>
          {(websiteLink || githubLink) && (
            <div className="pj-actions">
              {websiteLink && (
                <a className="pj-btn pj-btn--main" href={websiteLink} target="_blank" rel="noopener noreferrer">
                  <FiExternalLink size={16} /> {siteLinkLabel(websiteLink)}
                </a>
              )}
              {githubLink && (
                <a className="pj-btn" href={githubLink} target="_blank" rel="noopener noreferrer">
                  <FaGithub size={16} /> View code
                </a>
              )}
            </div>
          )}
        </header>

        {image && (
          <div className="pj-gallery">
            <figure>
              <div className="pj-stage"><img src={image.url} alt={image.caption || `${title} screenshot`} /></div>
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
            {images.length > 1 && (
              <div className="pj-thumbs">
                {images.map((img, i) => (
                  <button key={i} type="button" aria-pressed={i === imgIdx} aria-label={`Show image ${i + 1}`} onClick={() => setImgIdx(i)}>
                    <img src={img.url} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="pj-cols" style={image ? undefined : { marginTop: '3rem' }}>
          <div>
            {sections.map((section, i) => (
              <section key={i} className="pj-block">
                <h2>{section.title}</h2>
                {section.blocks.map((block, j) => block.type === 'list'
                  ? <ul key={j} className="pj-list">{block.items.map((item, k) => <li key={k}>{item}</li>)}</ul>
                  : <p key={j}>{block.text}</p>
                )}
              </section>
            ))}
            {features.length > 0 && (
              <section className="pj-block">
                <h2>Key features</h2>
                <ul className="pj-list pj-list--two">{features.map((f, i) => <li key={i}>{f}</li>)}</ul>
              </section>
            )}
          </div>

          <dl className="pj-facts">
            <div><dt>Category</dt><dd>{categoryLabel(project)}</dd></div>
            {tags.length > 0 && <div><dt>Tools and technologies</dt><dd>{tags.join(', ')}</dd></div>}
            {(websiteLink || githubLink) && (
              <div>
                <dt>Links</dt>
                {websiteLink && <dd><a href={websiteLink} target="_blank" rel="noopener noreferrer">{siteLinkLabel(websiteLink)}</a></dd>}
                {githubLink && <dd><a href={githubLink} target="_blank" rel="noopener noreferrer">GitHub repository</a></dd>}
              </div>
            )}
          </dl>
        </div>
      </main>

      {related.length > 0 && (
        <div className="pj-more">
          <div className="pj-wrap">
            <div className="pj-more-head">
              <h2>More projects</h2>
              <button type="button" onClick={onBack}>View all</button>
            </div>
            <div className="pj-grid">
              {related.map(p => <ProjectCard key={p.id} project={p} />)}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
