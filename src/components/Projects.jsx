import { useState, useEffect } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase'
import { useTheme } from '../context/ThemeContext'
import { CATEGORIES, getCategory, sortProjects } from '../projectUtils'
import ProjectCard from './ProjectCard'
import './projects.css'

export default function Projects() {
  const { theme } = useTheme()
  const [projects, setProjects] = useState([])
  const [status, setStatus]     = useState('loading')
  const [filter, setFilter]     = useState('all')

  useEffect(() => {
    getDocs(collection(db, 'projects'))
      .then(snap => {
        setProjects(sortProjects(snap.docs.map(d => ({ id: d.id, ...d.data() }))))
        setStatus('ready')
      })
      .catch(err => { console.error(err); setStatus('error') })
  }, [])

  // Only categories that have at least one project
  const groups = CATEGORIES
    .map(c => ({ ...c, items: projects.filter(p => getCategory(p) === c.id) }))
    .filter(g => g.items.length > 0)
  const shown = filter === 'all' ? groups : groups.filter(g => g.id === filter)
  const tabs  = [{ id: 'all', label: 'All', items: projects }, ...groups]

  return (
    <section id="projects" className={`pj pj-section ${theme === 'dark' ? 'pj--dark' : ''}`}>
      <div className="pj-wrap">
        <h2 className="pj-title">Projects</h2>
        <p className="pj-lead">
          AI tools, search optimization and full-stack websites, built for real clients and users.
        </p>

        {status === 'loading' && <p className="pj-note">Loading projects…</p>}
        {status === 'error' && <p className="pj-note">Projects could not be loaded. Please refresh the page.</p>}
        {status === 'ready' && projects.length === 0 && <p className="pj-note">No projects yet.</p>}

        {projects.length > 0 && (
          <>
            <div className="pj-tabs" role="group" aria-label="Filter projects by category">
              {tabs.map(tab => (
                <button key={tab.id} type="button" className="pj-tab"
                  aria-pressed={filter === tab.id} onClick={() => setFilter(tab.id)}>
                  {tab.label}<span className="pj-count">{tab.items.length}</span>
                </button>
              ))}
            </div>

            {shown.map(group => (
              <div key={group.id} className="pj-group">
                <div className="pj-group-head">
                  <h3>{group.label}</h3>
                  <p>{group.blurb}</p>
                </div>
                <div className="pj-grid">
                  {group.items.map(p => <ProjectCard key={p.id} project={p} />)}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </section>
  )
}
