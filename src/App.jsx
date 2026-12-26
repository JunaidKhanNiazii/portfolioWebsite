import { lazy, Suspense, useState, useEffect, useRef } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsAndConditions from './components/TermsAndConditions'
import ProjectDetailPage from './components/ProjectDetailPage'
import WhatsAppButton from './components/WhatsAppButton'
import { goTo, readRoute } from './navigate'
import useProjects from './useProjects'
import './App.css'

// Visitors never download the admin code
const Login = lazy(() => import('./admin/Login'))
const AdminPage = lazy(() => import('./admin/AdminPage'))

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [route, setRoute] = useState(readRoute)
  const [tabCategory, setTabCategory] = useState(null)
  const { page: currentPage, projectId } = route
  const isAdminRoute = currentPage === 'admin'
  const { status } = useProjects()
  const lastPage = useRef(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  useEffect(() => {
    const handleHashChange = () => { setTabCategory(null); setRoute(readRoute()) }
    window.addEventListener('hashchange', handleHashChange)
    
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Move to the chosen section. The projects list changes the page height when it loads, so go again then.
  const { section, category } = route
  useEffect(() => {
    if (currentPage !== 'home') { lastPage.current = currentPage; window.scrollTo({ top: 0, behavior: 'instant' }); return }
    const cameFromOtherPage = lastPage.current !== 'home'
    if (status !== 'loading') lastPage.current = 'home'
    if (section) document.getElementById(section)?.scrollIntoView({ behavior: cameFromOtherPage ? 'instant' : 'smooth' })
  }, [route, currentPage, section, status])

  // Changing tab keeps the page where it is, and the link can still be shared
  const showCategory = (id) => {
    window.history.replaceState(null, '', id === 'all' ? '#projects' : `#projects/${id}`)
    setTabCategory(id)
  }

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

  const goHome = () => goTo('home')

  // Privacy & Terms pages
  if (currentPage === 'privacy') return <PrivacyPolicy onBack={goHome} />
  if (currentPage === 'terms')   return <TermsAndConditions onBack={goHome} />

  // Project detail page
  if (currentPage === 'project' && projectId) {
    return <ProjectDetailPage key={projectId} projectId={projectId} onBack={() => goTo('projects')} />
  }

  // Admin route - requires authentication
  if (isAdminRoute) {
    return (<Suspense fallback={null}>{user ? <AdminPage /> : <Login onLoginSuccess={handleLoginSuccess} />}</Suspense>)
  }

  // Public single-page scrollable website
  return (
    <div>
      <Navbar />
      <Home />
      <Projects category={tabCategory ?? category} onCategory={showCategory} />
      <About />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
