import { useState } from 'react'
import { Instagram, Facebook, Twitter, ChevronDown, Palette, Megaphone, Search, Share2 } from 'lucide-react'

const whatWeDoItems = [
  { icon: Palette, title: 'Design' },
  { icon: Megaphone, title: 'Digital Advertising' },
  { icon: Search, title: 'SEO' },
  { icon: Share2, title: 'Social Media' },
]

export default function Footer() {
  const [dropdownOpen, setDropdownOpen] = useState(false)

  return (
    <footer className="bg-black dark:bg-brand-surface pt-16 pb-8 border-t border-brand-border">
      <div className="section-container grid md:grid-cols-4 gap-10 mb-10 ">
        <div>
          <a href="#top" className="inline-flex items-center gap-2 mb-4">
            <img src="/logo.png" alt="Greendy logo" className="h-9 w-auto" />
          </a>
          <p className="text-brand-muted text-sm max-w-xs">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Accumsan, cursus adipiscing pulvinar diam.
          </p>
        </div>

        <div>
          <h4 className="text-brand-text font-semibold mb-4">Menu</h4>
          <ul className="space-y-2 text-sm text-brand-muted">
            <li><a href="#who-we-are" className="hover:text-brand-green">Who we are</a></li>
            <li>
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className="flex items-center gap-1 hover:text-brand-green"
              >
                <a href="#what-we-do" onClick={(e) => e.stopPropagation()} className="hover:text-brand-green">
                  What we do
                </a>
                <ChevronDown size={14} className={dropdownOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
              </button>

              {dropdownOpen && (
                <ul className="mt-2 ml-2 space-y-2 border-l border-brand-border pl-3">
                  {whatWeDoItems.map(({ icon: Icon, title }) => (
                    <li key={title}>
                      <a href="#what-we-do" className="flex items-center gap-2 hover:text-brand-green">
                        <Icon size={14} />
                        {title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
            <li><a href="#reviews" className="hover:text-brand-green">Reviews</a></li>
            <li><a href="#blog" className="hover:text-brand-green">Blog</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-brand-text font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-brand-green">
            <li>+1 (876) 40 1027</li>
            <li>Support@company.com</li>
          </ul>
        </div>

        <div>
          <div className="flex gap-3">
            <a href="#" aria-label="Instagram" className="text-brand-green"><Instagram size={32} /></a>
            <a href="#" aria-label="Facebook" className="text-brand-green"><Facebook size={32} /></a>
            <a href="#" aria-label="Twitter" className="text-brand-green"><Twitter size={32} /></a>
          </div>
        </div>
      </div>

      <div className="section-container border-t border-green-500 pt-6 flex flex-col sm:flex-row justify-between text-xs text-brand-muted gap-2">
        <p>Copyright 2021 Greendy All Rights Reserve</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-brand-green">Term of use</a>
          <a href="#" className="hover:text-brand-green">Privacy Policy</a>
        </div>
      </div>
    </footer>
  )
}