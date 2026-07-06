import { useState } from 'react'
import { ChevronDown, Menu, X, Palette, Megaphone, Search, Share2, Sun, Moon } from 'lucide-react'
import CheckupModal from '../CheckupModal/CheckupModal.jsx'

const navLinks = [
  { label: 'Who we are', href: '#who-we-are' },
  { label: 'What we do', href: '#what-we-do', dropdown: true },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Blog', href: '#blog' },
]

const whatWeDoItems = [
  { icon: Palette, title: 'Design', desc: 'Create & developpe your brand' },
  { icon: Megaphone, title: 'Digital Advertising', desc: 'We grow your online visibility' },
  { icon: Search, title: 'SEO', desc: 'We grow you website position' },
  { icon: Share2, title: 'Social Media', desc: 'We manage you social media' },
]

export default function Header({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileWhatWeDoOpen, setMobileWhatWeDoOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  const scrollTo = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    setDropdownOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  let chevronClass = 'transition-transform'
  if (dropdownOpen) {
    chevronClass = 'transition-transform rotate-180'
  }

  let mobileChevronClass = 'transition-transform'
  if (mobileWhatWeDoOpen) {
    mobileChevronClass = 'transition-transform rotate-180'
  }

  return (
    <>
      <header className="w-full bg-brand-bg/95 backdrop-blur sticky top-0 z-50 border-b border-brand-border">
        <div className="section-container flex items-center justify-between py-5">
          <a href="#top" onClick={(e) => scrollTo(e, '#top')} className="flex items-center gap-2">
            <div className="flex items-center">
              <div className="bg-green-600 w-[60px] h-9 px-7 flex items-center rounded-sm">
                <span className=" text-lg leading-none -ml-[2px] text-gray-900 dark:text-white">LOG</span>
                <span className=" text-lg leading-none -ml-[2px] text-gray-900 dark:text-white">O</span>
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-brand-text/80">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="flex items-center gap-1 hover:text-brand-green transition-colors"
                  >
                    {link.label}
                    <ChevronDown size={16} className={chevronClass} />
                  </a>

                  {dropdownOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-80 z-50">
                      <div className="bg-brand-bg border border-brand-border rounded-2xl shadow-2xl py-3 px-2">
                        {whatWeDoItems.map(({ icon: Icon, title, desc }) => (
                          <a
                            key={title}
                            href={link.href}
                            onClick={(e) => scrollTo(e, link.href)}
                            className="flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-brand-surface2 transition-colors"
                          >
                            <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-brand-green/10 border border-brand-green/30 flex items-center justify-center text-brand-green">
                              <Icon size={18} />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-brand-text">{title}</span>
                              <span className="block text-xs text-brand-muted mt-0.5">{desc}</span>
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className="hover:text-brand-green transition-colors"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="hidden lg:inline-flex text-white items-center bg-brand-green text-xs xl:text-sm px-4 xl:px-5 py-2.5 xl:py-3 whitespace-nowrap hover:bg-brand-greenDark transition-colors"
          >
            Get you free website review
            <img src="/right arrow.png" alt="" className="ml-3 xl:ml-5 w-4 h-4 xl:w-auto xl:h-auto" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="ml-2 w-9 h-9 rounded-full border border-brand-border flex items-center justify-center text-brand-text hover:border-brand-green transition-colors"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button className="lg:hidden text-brand-text" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu">
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-green-500 text-white border-t border-brand-border px-6 py-4 flex flex-col gap-4">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label}>
                  <div className="flex items-center justify-between">
                    <a
                      href={link.href}
                      onClick={(e) => scrollTo(e, link.href)}
                      className="text-sm font-medium text-white hover:text-brand-green"
                    >
                      {link.label}
                    </a>
                    <button
                      type="button"
                      onClick={() => setMobileWhatWeDoOpen((v) => !v)}
                      aria-label="Toggle what we do menu"
                      className="text-white"
                    >
                      <ChevronDown size={18} className={mobileChevronClass} />
                    </button>
                  </div>
                  {mobileWhatWeDoOpen && (
                    <div className="mt-3 flex flex-col gap-3 p-6 bg-white">
                      {whatWeDoItems.map(({ icon: Icon, title, desc }) => (
                        <a
                          key={title}
                          href={link.href}
                          onClick={(e) => scrollTo(e, link.href)}
                          className="flex items-start gap-3 "
                        >
                          <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand-green/10 border border-brand-green/30 flex items-center justify-center text-brand-green">
                            <Icon size={16} />
                          </span>
                          <span>
                            <span className="block text-sm font-medium text-black">{title}</span>
                            <span className="block text-xs text-brand-muted">{desc}</span>
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className="text-sm font-medium text-white hover:text-brand-green"
                >
                  {link.label}
                </a>
              )
            )}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                setModalOpen(true)
              }}
              className="inline-flex justify-center items-center bg-brand-green text-brand-bg text-sm px-5 py-3 rounded-md"
            >
              Get you free website review
            </button>
          </div>
        )}
      </header>

      <CheckupModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
