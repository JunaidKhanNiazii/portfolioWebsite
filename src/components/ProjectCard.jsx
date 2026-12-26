import { FaGithub } from 'react-icons/fa'
import { FiExternalLink } from 'react-icons/fi'
import { siteLinkLabel } from '../projectUtils'

export default function ProjectCard({ project }) {
  const { id, title, description, imageUrl, githubLink, websiteLink } = project
  const tags = project.tags || []

  return (
    <article className="pj-card">
      <div className="pj-card-img">
        {imageUrl && <img src={imageUrl} alt="" loading="lazy" />}
      </div>
      <div className="pj-card-body">
        <h4 className="pj-card-title">
          <a href={`#project/${id}`} onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}>{title}</a>
        </h4>
        <p className="pj-card-text">{description}</p>
        <div className="pj-card-foot">
          <span>{tags.slice(0, 3).join(', ')}</span>
          <span className="pj-card-links">
            {githubLink && (
              <a href={githubLink} target="_blank" rel="noopener noreferrer" aria-label={`${title} on GitHub`} title="GitHub"><FaGithub size={17} /></a>
            )}
            {websiteLink && (
              <a href={websiteLink} target="_blank" rel="noopener noreferrer" aria-label={`${siteLinkLabel(websiteLink)}: ${title}`} title={siteLinkLabel(websiteLink)}><FiExternalLink size={17} /></a>
            )}
          </span>
        </div>
      </div>
    </article>
  )
}
