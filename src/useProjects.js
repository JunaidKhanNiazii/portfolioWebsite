import { useEffect, useSyncExternalStore } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from './firebase'
import { sortProjects } from './projectUtils'

// One shared copy of the projects for the navbar, the projects section and the detail page
let state = { projects: [], status: 'loading' }
let request = null
const listeners = new Set()

const setState = (next) => { state = next; listeners.forEach(fn => fn()) }
const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn) }

function load() {
  if (request) return
  request = getDocs(collection(db, 'projects'))
    .then(snap => setState({ projects: sortProjects(snap.docs.map(d => ({ id: d.id, ...d.data() }))), status: 'ready' }))
    .catch(err => { console.error(err); if (state.status !== 'ready') setState({ projects: [], status: 'error' }) })
    .finally(() => { request = null })
}

// Shows the saved copy at once and refreshes it when a page opens
export default function useProjects() {
  useEffect(load, [])
  return useSyncExternalStore(subscribe, () => state)
}
