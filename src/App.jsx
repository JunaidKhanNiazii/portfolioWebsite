import { useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Login from './admin/Login'
import AdminPage from './admin/AdminPage'
import Footer from './components/Footer'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsAndConditions from './components/TermsAndConditions'
import ProjectDetailPage from './components/ProjectDetailPage'
import WhatsAppButton from './components/WhatsAppButton'
import './App.css'

// Which page the URL hash points to
function readRoute() {
  const hash = window.location.hash.slice(1)
  if (hash.startsWith('project/')) return { page: 'project', projectId: hash.replace('project/', '') }
  if (hash === 'admin' || hash === 'privacy' || hash === 'terms') return { page: hash, projectId: null }
  return { page: 'home', projectId: null }
}

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [route, setRoute] = useState(readRoute)
  const { page: currentPage, projectId } = route
  const isAdminRoute = currentPage === 'admin'

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  useEffect(() => {
    const handleHashChange = () => setRoute(readRoute())
    window.addEventListener('hashchange', handleHashChange)
    
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleLoginSuccess = () => {
    window.location.hash = 'admin'
    setRoute(readRoute())
  }

  // Only the admin page needs to wait for the login check
  if (loading && isAdminRoute) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  const goHome = () => {
    window.location.hash = ''
    setRoute(readRoute())
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Privacy & Terms pages
  if (currentPage === 'privacy') return <PrivacyPolicy onBack={goHome} />
  if (currentPage === 'terms')   return <TermsAndConditions onBack={goHome} />

  // Project detail page
  if (currentPage === 'project' && projectId) {
    return <ProjectDetailPage key={projectId} projectId={projectId} onBack={() => { window.location.hash = ''; setTimeout(() => { document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }, 100) }} />
  }

  // Admin route - requires authentication
  if (isAdminRoute) {
    if (!user) {
      return <Login onLoginSuccess={handleLoginSuccess} />
    }
    return <AdminPage />
  }

  // Public single-page scrollable website
  return (
    <div>
      <Navbar />
      <Home />
      <Projects />
      <About />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App