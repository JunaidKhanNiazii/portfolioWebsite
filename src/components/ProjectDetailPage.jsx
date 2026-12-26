import { useState } from 'react'
import { FaGithub } from 'react-icons/fa'
import { FiExternalLink } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'
import { categoryLabel, getCategory, parseDescription, siteLinkLabel } from '../projectUtils'
import useProjects from '../useProjects'
import Footer from './Footer'
import Navbar from './Navbar'
import ProjectCard from './ProjectCard'
import './projects.css'

export default function ProjectDetailPage({ projectId, onBack }) {
  const { theme } = useTheme()
  const { projects, status } = useProjects()
  const [imgIdx, setImgIdx] = useState(0)

  const project = projects.find(p => p.id === projectId)

  return (
    <div className={`pj pj-detail ${theme === 'dark' ? 'pj--dark' : ''}`}>
      <Navbar solid />

      {!project && (
        <div className="pj-wrap pj-detail-main pj-note" style={{ minHeight: '70vh' }}>
          {status === 'loading' ? <p>Loading project…</p> : (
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
