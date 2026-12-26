// Public pages live in the URL hash:
//   #projects  #projects/ai  #about  #contact  #project/<id>  #privacy  #terms  #admin
const SECTIONS = ['home', 'projects', 'about', 'contact']

export function readRoute() {
  const [first, second = null] = window.location.hash.slice(1).split('/')
  if (first === 'project' && second) return { page: 'project', projectId: second }
  if (['admin', 'privacy', 'terms'].includes(first)) return { page: first }
  return {
    page: 'home',
    section: SECTIONS.includes(first) ? first : null,
    category: first === 'projects' ? second : null,
  }
}

// Go to a page or section from anywhere. Choosing the current one again still scrolls to it.
export function goTo(hash) {
  if (window.location.hash.slice(1) === hash) window.dispatchEvent(new HashChangeEvent('hashchange'))
  else window.location.hash = hash
}
