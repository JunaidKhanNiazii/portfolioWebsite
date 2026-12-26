// Project categories, in the order they appear on the site.
// To add a category, add one line here: the public page and the admin form both read this list.
export const CATEGORIES = [
  { id: 'ai',      label: 'AI & Automation',     blurb: 'Assistants, computer vision and workflow automation.' },
  { id: 'website', label: 'Website Development', blurb: 'Full-stack platforms, online stores and business websites.' },
  { id: 'seo',     label: 'SEO',                 blurb: 'Local, on-page and technical search optimization.' },
]

const AI_TAG  = /\b(ai|rag|llms?|nlp|openai|claude|tensorflow|computer vision|machine learning|automation|face recognition)\b/i
const SEO_TAG = /\bseo\b/i

// Projects saved before categories existed have none, so work one out from the tags.
export function getCategory(project) {
  if (CATEGORIES.some(c => c.id === project.category)) return project.category
  const tags = project.tags || []
  if (tags.some(tag => SEO_TAG.test(tag))) return 'seo'
  if (tags.some(tag => AI_TAG.test(tag)))  return 'ai'
  return 'website'
}

// Categories with their projects, leaving out empty ones
export const groupByCategory = (projects) => CATEGORIES
  .map(c => ({ ...c, items: projects.filter(p => getCategory(p) === c.id) }))
  .filter(g => g.items.length > 0)

export const categoryLabel = (project) =>
  CATEGORIES.find(c => c.id === getCategory(project)).label

export const sortProjects = (list) =>
  [...list].sort((a, b) => (a.order ?? 999) - (b.order ?? 999))

export const siteLinkLabel = (url) =>
  /^https?:\/\/(www\.)?github\.com\//i.test(url) ? 'App repository' : 'Visit website'

// Starter text for the admin "Detailed Description" box.
export const DESCRIPTION_TEMPLATE = `## Overview
What the project is and who it is for.

## The challenge
The problem that needed solving.

## What I built
- First main part
- Second main part

## Result
What changed, or the current status.`

// Break a long paragraph into short ones, two sentences each.
function splitParagraph(text) {
  if (text.length <= 260) return [text]
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
  const out = []
  for (let i = 0; i < sentences.length; i += 2) out.push(sentences.slice(i, i + 2).join(' '))
  return out
}

// Turn description text into sections. "## Title" starts a section and "- item" makes a bullet.
export function parseDescription(text = '') {
  const sections = []
  let current = null
  const section = () => {
    if (!current) { current = { title: 'Overview', blocks: [] }; sections.push(current) }
    return current
  }

  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    const heading = line.match(/^#{1,3}\s+(.+)$/)
    const bullet  = line.match(/^[-*•]\s+(.+)$/)
    if (heading) {
      current = { title: heading[1], blocks: [] }
      sections.push(current)
    } else if (bullet) {
      const { blocks } = section()
      const last = blocks[blocks.length - 1]
      if (last?.type === 'list') last.items.push(bullet[1])
      else blocks.push({ type: 'list', items: [bullet[1]] })
    } else {
      section().blocks.push(...splitParagraph(line).map(p => ({ type: 'text', text: p })))
    }
  }
  return sections.filter(s => s.blocks.length > 0)
}
