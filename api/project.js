// Shareable project links: /project/<name or id>
// LinkedIn and others drop everything after "#", so they can't see "#project/<id>".
// This page gives them the project's title and cover, then sends visitors to the project on the site.
const SITE = 'https://junaidportfolio-black.vercel.app'
const FIREBASE_PROJECT = process.env.VITE_FIREBASE_PROJECT_ID || 'portfolio-1616e'
const FIELDS = ['title', 'description', 'imageUrl'].map(f => `mask.fieldPaths=${f}`).join('&')
const PROJECTS_URL = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT}/databases/(default)/documents/projects?pageSize=300&${FIELDS}`

// Projects with their own link picture in public/images/share/<id>.png. The others use their cover.
const SHARE_IMAGES = new Set([
  '7grGOrtf8RljxME5gjXt',
  'B8TLt1ULBRqv82AmFAP7',
  'EWr1J97Tw65ztjZVktU6',
  'If1lVKmo9uJhJMZ9yF8V',
  'Mc0ggq351Zo2R9IabZbO',
  'PeAzBXcuxgsnjLW75Fcg',
  'RJRhhMx7YZqM13gyphwg',
  'UKGfw4l9aOIR8Z7zurOE',
  'WUbQ9CzZZF7akrei3lZZ',
  'aMTibx89WDaLQtQtr2Pb',
  'iMAfOy03iZEFv6rxyAOV',
  'iPS048lG9czpieIu7ECY',
  'ipA7heOuI393HtYhSz8r',
  'kYT62zczP3X0eOA5v6cC',
  'qDKOsBTwC8OLsoxwaQOW',
])

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const escapeHtml = (text) => String(text).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)

async function loadProjects() {
  const res = await fetch(PROJECTS_URL, { signal: AbortSignal.timeout(8000) })
  if (!res.ok) throw new Error(`Firestore answered ${res.status}`)
  const { documents = [] } = await res.json()
  return documents.map(({ name, fields = {} }) => ({
    id: name.split('/').pop(),
    title: fields.title?.stringValue || '',
    description: fields.description?.stringValue || '',
    imageUrl: fields.imageUrl?.stringValue || '',
  }))
}

// Accepts the id, the full name, or the start of the name: "fitzone" finds "FitZone: Vision-Based…"
function findProject(projects, key) {
  const slug = slugify(key)
  return projects.find(p => p.id === key)
    || projects.find(p => slug && slugify(p.title) === slug)
    || projects.find(p => slug && slugify(p.title).startsWith(`${slug}-`))
}

function shareImage({ id, imageUrl }) {
  if (SHARE_IMAGES.has(id)) return `${SITE}/images/share/${id}.png`
  return /^https:\/\//.test(imageUrl) ? imageUrl : `${SITE}/junaid-ameer-khan.jpg`
}

export default async function handler(req, res) {
  const key = String(req.query.key || '').slice(0, 200)
  let project
  try {
    project = findProject(await loadProjects(), key)
  } catch (err) {
    console.error('Project link failed:', err.message)
  }

  if (!project) {
    res.setHeader('Cache-Control', 'no-store')
    return res.redirect(302, '/#projects')
  }

  const title = escapeHtml(project.title)
  const description = escapeHtml(project.description)
  // LinkedIn keeps an old preview for days. Adding ?v=2 to a link makes it read the page again.
  const version = /^\d{1,4}$/.test(req.query.v) ? `?v=${req.query.v}` : ''
  const url = `${SITE}/project/${encodeURIComponent(key)}${version}`
  const image = escapeHtml(shareImage(project))
  const target = `/#project/${encodeURIComponent(project.id)}`

  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=3600')
  return res.status(200).send(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Junaid Ameer Khan</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Junaid Ameer Khan">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${image}">
<meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
<script>location.replace('${target}')</script>
</head>
<body style="margin:0;min-height:100vh;display:grid;place-content:center;gap:1rem;padding:1.5rem;text-align:center;background:#08080a;color:#f8f9fb;font-family:Roboto,sans-serif">
<h1 style="margin:0;font-size:1.5rem">${title}</h1>
<p style="margin:0;color:#9ca3b4">${description}</p>
<a href="${target}" style="color:#6ea2f5">Open project</a>
</body>
</html>`)
}
