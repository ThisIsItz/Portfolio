import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ThemeToggle } from '@/components/common/ThemeToggle'

interface NavItem {
  name: string
  href: string
}

const navItems: NavItem[] = [
  {
    name: 'Home',
    href: '#hero'
  },
  { name: 'About', href: '#about' },
  {
    name: 'Skills',
    href: '#skills'
  },
  {
    name: 'Work',
    href: '#work'
  },
  {
    name: 'Projects',
    href: '#projects'
  },
  {
    name: 'Contact',
    href: '#contact'
  }
]
export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false)
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = isMenuOpen ? 'hidden' : originalOverflow

    return () => {
      document.body.style.overflow = originalOverflow
    }
  }, [isMenuOpen])

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    // Keep keyboard and screen reader focus inside the open overlay
    const backgroundElements = document.querySelectorAll('main, footer')
    backgroundElements.forEach((element) => element.setAttribute('inert', ''))

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return
      }
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      backgroundElements.forEach((element) => element.removeAttribute('inert'))
    }
  }, [isMenuOpen])

  return (
    <>
      <nav
        className={cn(
          'fixed w-full z-50 transition-all duration-300',
          isScrolled ? 'py-3 bg-background/70 backdrop-blur-md' : 'py-5'
        )}
      >
        <div className="container flex items-center justify-between">
          <a
            className="text-xl font-bold text-primary flex items-center"
            href="#hero"
          >
            <span className="relative z-10 font-grotesk">
              <span className="text-glow text-foreground">Itziar</span> Urbieta
            </span>
          </a>
          <div className="hidden md:flex items-center space-x-8 font-grotesk">
            {navItems.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="text-foreground/80 hover:text-primary transition-colors duration-300"
              >
                {item.name}
              </a>
            ))}
            <ThemeToggle className="text-foreground shrink-0 ml-2" />
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle className="text-foreground" />
            <button
              ref={menuButtonRef}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="p-2 text-foreground z-50 focus-ring rounded-md"
              aria-label={isMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? (
                <X className="size-6" />
              ) : (
                <Menu className="size-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        className={cn(
          'fixed inset-0 bg-background/95 backdrop-blur-md z-40 flex flex-col items-center justify-center',
          'transition-all duration-300 md:hidden',
          isMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        )}
      >
        <div className="flex flex-col space-y-8 text-xl font-grotesk">
          {navItems.map((item, key) => (
            <a
              key={key}
              href={item.href}
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="text-foreground/80 hover:text-primary transition-colors duration-300"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
