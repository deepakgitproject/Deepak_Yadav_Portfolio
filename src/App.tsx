import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import Particles from './components/Particles'
import TargetCursor from './components/TargetCursor'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About'))
const Certifications = lazy(() => import('./pages/Certifications'))
const Contact = lazy(() => import('./pages/Contact'))
const Engineering = lazy(() => import('./pages/Engineering'))
const Experience = lazy(() => import('./pages/Experience'))
const NotFound = lazy(() => import('./pages/NotFound'))
const ProjectCaseStudy = lazy(() => import('./pages/ProjectCaseStudy'))
const Projects = lazy(() => import('./pages/Projects'))
const Resume = lazy(() => import('./pages/Resume'))
const Skills = lazy(() => import('./pages/Skills'))

function RouteFallback() {
  return (
    <div className="page-shell flex min-h-[60vh] items-center justify-center">
      <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--faint)]">
        <span className="h-1.5 w-1.5 animate-pulse bg-[var(--accent)]" />
        Loading section
      </p>
    </div>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <TargetCursor 
        spinDuration={2} 
        hideDefaultCursor 
        parallaxOn 
        cursorColor="#c8ff3d"
        cursorColorOnTarget="#9b8cff"
      />
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: 'none' }}>
        <Particles
          particleColors={['#c8ff3d', '#7f8879', '#9b8cff']}
          particleCount={200}
          particleSpread={15}
          speed={0.15}
          particleBaseSize={120}
          glow={1}
          twinkle={0.5}
          moveParticlesOnHover
          hoverEffect="parallax"
          opacity={0.8}
        />
      </div>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ScrollToTop />
        <Header />
        <main id="main">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectCaseStudy />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/engineering" element={<Engineering />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  )
}
