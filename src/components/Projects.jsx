import { useTheme } from '../context/ThemeContext'
import { groupByCategory } from '../projectUtils'
import useProjects from '../useProjects'
import ProjectCard from './ProjectCard'
import './projects.css'

export default function Projects({ category, onCategory }) {
  const { theme } = useTheme()
  const { projects, status } = useProjects()

  const groups = groupByCategory(projects)
  const filter = groups.some(g => g.id === category) ? category : 'all'
  const shown  = filter === 'all' ? groups : groups.filter(g => g.id === filter)
  const tabs   = [{ id: 'all', label: 'All', items: projects }, ...groups]

  return (
    <section id="projects" className={`pj pj-section ${theme === 'dark' ? 'pj--dark' : ''}`}>
      <div className="pj-wrap">
        <h2 className="pj-title">Projects</h2>
        <p className="pj-lead">
          AI tools, full-stack websites and search optimization, built for real clients and users.
        </p>

        {status === 'loading' && <p className="pj-note">Loading projects…</p>}
        {status === 'error' && <p className="pj-note">Projects could not be loaded. Please refresh the page.</p>}
        {status === 'ready' && projects.length === 0 && <p className="pj-note">No projects yet.</p>}

        {projects.length > 0 && (
          <>
            <div className="pj-tabs" role="group" aria-label="Filter projects by category">
              {tabs.map(tab => (
                <button key={tab.id} type="button" className="pj-tab"
                  aria-pressed={filter === tab.id} onClick={() => onCategory(tab.id)}>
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
