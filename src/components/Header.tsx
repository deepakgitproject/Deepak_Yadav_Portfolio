import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Logo from './Logo'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Skills', to: '/skills' },
  { label: 'Engineering', to: '/engineering' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const mobileNavRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const container = mobileNavRef.current
    if (!container) return

    const getFocusable = () =>
      Array.from(container.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(
        (element) => element.offsetParent !== null,
      )

    getFocusable()[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return

      const focusable = getFocusable()
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      menuButtonRef.current?.focus()
    }
  }, [open])

  return (
    <>
      <header
        className={`no-print fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled ? 'border-b border-[var(--line)] bg-[#0a0b0a]/88 backdrop-blur-xl' : 'border-b border-transparent'
        }`}
      >
        <div className="page-shell flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo onClick={() => setOpen(false)} />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link cursor-target ${isActive ? 'active' : ''}`}
                data-cursor-label={item.label}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://drive.google.com/file/d/1RjUNMxsz1678Aph0hsjJZ2Ttjzv4d-fE/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-target hidden items-center gap-2 border border-[var(--line-strong)] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:flex"
              data-cursor-label="Résumé"
            >
              Résumé <ArrowUpRight size={12} strokeWidth={1.6} />
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className="cursor-target flex h-10 w-10 items-center justify-center border border-[var(--line-strong)] text-[var(--paper)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
              data-cursor-label="Menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
        <motion.div
          className="h-px origin-left bg-[var(--accent)]"
          style={{ scaleX: progress }}
          aria-hidden="true"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={mobileNavRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col bg-[#0a0b0a] pt-[var(--header-h)] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="page-shell flex flex-1 flex-col justify-center gap-1 pb-16" aria-label="Mobile">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 + index * 0.045, duration: 0.35 }}
                >
                  <NavLink
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `cursor-target flex items-baseline gap-4 border-b border-[var(--line)] py-4 font-display text-[clamp(2rem,9vw,3.4rem)] font-medium tracking-[-0.04em] transition-colors ${
                        isActive ? 'text-[var(--accent)]' : 'text-[var(--paper)] hover:text-[var(--accent)]'
                      }`
                    }
                    data-cursor-label={item.label}
                  >
                    <span className="font-mono text-[10px] tracking-[0.1em] text-[var(--faint)]">0{index + 1}</span>
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                className="mt-8 flex flex-col gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.36 }}
              >
                <a
                  href="https://drive.google.com/file/d/1RjUNMxsz1678Aph0hsjJZ2Ttjzv4d-fE/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary cursor-target"
                  data-cursor-label="View Résumé"
                >
                  View résumé <ArrowUpRight size={14} />
                </a>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--faint)]">
                  Etawah, Uttar Pradesh · India
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
