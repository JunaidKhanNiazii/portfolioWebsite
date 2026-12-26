import { useEffect, useRef, useState } from 'react'
import { FiChevronDown, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'
import { groupByCategory } from '../projectUtils'
import { goTo } from '../navigate'
import useProjects from '../useProjects'
import Logo from './Logo'
import './navbar.css'

// `solid` keeps the bar filled in on pages without the hero behind it
export default function Navbar({ solid = false }) {
  const { theme, toggleTheme } = useTheme()
  const { projects } = useProjects()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileProjects, setMobileProjects] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuArea = useRef(null)
  const menuButton = useRef(null)
  const closeTimer = useRef(null)
  const groups = groupByCategory(projects)

  const closeAll = () => { clearTimeout(closeTimer.current); setMenuOpen(false); setMobileOpen(false); setMobileProjects(false) }
  const open = (hash) => { closeAll(); goTo(hash) }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); else setMenuOpen(false) }
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (menuArea.current?.contains(document.activeElement)) menuButton.current?.focus()
      setMenuOpen(false); setMobileOpen(false)
    }
    const onPress = (e) => { if (!menuArea.current?.contains(e.target)) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPress)
    return () => {
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPress)
      clearTimeout(closeTimer.current)
    }
  }, [])

  // The short delay lets the pointer cross from the button to the menu
  const onEnter = (e) => { if (e.pointerType === 'mouse') { clearTimeout(closeTimer.current); setMenuOpen(true) } }
  const onLeave = (e) => { if (e.pointerType === 'mouse') closeTimer.current = setTimeout(() => setMenuOpen(false), 180) }
  const onBlur = (e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false) }

  // With a mouse the menu is already open on hover, so a click goes to all projects.
  // Touch and keyboard have no hover, so there it opens and closes the menu.
  const pointer = useRef('')
  const onProjectsClick = () => {
    if (pointer.current === 'mouse') open('projects')
    else setMenuOpen(o => !o)
    pointer.current = ''
  }

  return (
    <>
      <header className={`nav ${solid || scrolled || mobileOpen || menuOpen ? 'nav--solid' : ''}`}>
        <nav className="nav-row" aria-label="Main">
          <a className="nav-brand" href="#home" onClick={e => { e.preventDefault(); open('home') }}>
            <Logo />
          </a>

          <ul className="nav-links">
            <li><button type="button" className="nav-link" onClick={() => open('home')}>Home</button></li>
            <li ref={menuArea} onPointerEnter={onEnter} onPointerLeave={onLeave} onBlur={onBlur}>
              <button ref={menuButton} type="button" className="nav-link" aria-expanded={menuOpen} aria-controls="projects-menu"
                onPointerDown={e => { pointer.current = e.pointerType }} onClick={onProjectsClick}>
                Projects <FiChevronDown size={16} aria-hidden="true" />
              </button>
              {menuOpen && (
                <div id="projects-menu" className="nav-menu">
                  {groups.map(group => (
                    <div key={group.id}>
                      <button type="button" className="nav-cat" onClick={() => open(`projects/${group.id}`)}>
                        {group.label}<span>{group.items.length}</span>
                      </button>
                      <ul>
                        {group.items.map(p => (
                          <li key={p.id}><a href={`#project/${p.id}`} onClick={closeAll}>{p.title}</a></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <button type="button" className="nav-all" onClick={() => open('projects')}>View all projects</button>
                </div>
              )}
            </li>
            <li><button type="button" className="nav-link" onClick={() => open('about')}>About</button></li>
            <li><button type="button" className="nav-link" onClick={() => open('contact')}>Contact</button></li>
          </ul>

          <div className="nav-tools">
            <button type="button" className="nav-theme" onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
              {theme === 'dark' ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>
            <button type="button" className="nav-cta" onClick={() => open('contact')}>Discover</button>
            <button type="button" className="nav-burger" aria-label="Menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(o => !o)}>
              {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div className="nav-mobile">
            <ul>
              <li><button type="button" onClick={() => open('home')}>Home</button></li>
              <li>
                <button type="button" className="nav-link" aria-expanded={mobileProjects} onClick={() => setMobileProjects(o => !o)}>
                  Projects <FiChevronDown size={20} aria-hidden="true" />
                </button>
                {mobileProjects && (
                  <ul>
                    <li><button type="button" onClick={() => open('projects')}>All projects <span>{projects.length || ''}</span></button></li>
                    {groups.map(g => (
                      <li key={g.id}><button type="button" onClick={() => open(`projects/${g.id}`)}>{g.label} <span>{g.items.length}</span></button></li>
                    ))}
                  </ul>
                )}
              </li>
              <li><button type="button" onClick={() => open('about')}>About</button></li>
              <li><button type="button" onClick={() => open('contact')}>Contact</button></li>
            </ul>
          </div>
        )}
      </header>
      {mobileOpen && <div className="nav-shade" onClick={closeAll} />}
    </>
  )
}
