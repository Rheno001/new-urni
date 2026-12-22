import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../../assets/URNI-logo.png'
import { DonateModal } from '../../DonateModal'

const navLinks: Record<string, string> = {
 Home: '/',
 'About Us': '/about-us',
 Programmes: '/programmes',
 'What We Do': '/programmes',
 Article: '/news',
 Gallery: '/gallery',
 'Contact Us': '/contact',
 Volunteer: '/volunteer',
 'Who We Are': '/about-us#who-we-are',
 'Mission/Vision': '/about-us#mission',
 Leadership: '/about-us#leadership-section',
 'Our Patron': '/our-patron',
}

type NavbarProps = {
 items?: string[]
 ctaLabel?: string
 ctaHref?: string
 overlapsHero?: boolean
 onSearchClick?: () => void
}

export function Navbar({
 items = ['Home', 'About Us', 'What We Do', 'Article', 'Gallery', 'Contact Us'],
 ctaLabel = 'Membership',
 ctaHref = '/membership',
 overlapsHero = false,
 onSearchClick,
}: NavbarProps) {
 const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDonateOpen, setIsDonateOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

 return (
 <>
 <header
      className={`sticky z-40 mx-auto flex items-center justify-between gap-2 bg-white text-[#014421] transition-all duration-300 ${
        isScrolled
          ? 'top-0 mt-0 w-full rounded-none border-b border-[#014421]/10 px-4 py-3 md:px-8'
          : 'top-4 mt-4 w-[calc(100%-1.5rem)] max-w-[1360px] rounded-[26px] border border-[#014421]/10 p-3 sm:top-5 sm:mt-5 md:px-5'
      } ${overlapsHero ? '-mb-[84px] sm:-mb-[108px]' : ''}`}
    >
 <div className="inline-flex shrink-0 items-center justify-center transition-transform duration-300 hover:scale-105">
 <img
 src={logo}
 alt="URNI logo"
 className={`block h-auto ${overlapsHero ? 'w-36 md:w-48' : 'w-24 md:w-44'}`}
 />
 </div>

 <nav className="hidden flex-1 flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center lg:flex" aria-label="Main navigation">
 {items.map((item) => {
 const href = navLinks[item] ?? '#'
 return (
 <Link key={item} to={href} className="relative py-1 text-[0.78rem] font-black uppercase tracking-wider text-[#014421] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#025836] xl:text-[0.82rem]">
 {item}
 </Link>
 )
 })}
 </nav>

 <div className="hidden items-center justify-end gap-2.5 lg:flex">
 {onSearchClick && (
 <button
            type="button"
            onClick={onSearchClick}
            aria-label="Search site"
            className="btn-bounce inline-flex items-center justify-center rounded-full border border-[#014421]/20 bg-[#f1ffef] px-4 py-2 text-[0.75rem] font-black uppercase tracking-wider text-[#014421] transition hover:bg-[#e1f7df] sm:text-sm"
          >
            Search
          </button>
 )}
 {ctaLabel.toLowerCase().includes('donate') ? (
          <button
            type="button"
            onClick={() => setIsDonateOpen(true)}
            className="btn-bounce inline-flex items-center justify-center rounded-full bg-linear-to-b from-[#ffd700] to-[#e0b700] px-5 py-2 text-[0.75rem] font-black uppercase tracking-wider text-[#014421] transition-all sm:px-6 sm:text-sm"
          >
            {ctaLabel}
          </button>
        ) : (
          <Link to={ctaHref} className="btn-bounce inline-flex items-center justify-center rounded-full bg-linear-to-b from-[#ffd700] to-[#e0b700] px-5 py-2 text-[0.75rem] font-black uppercase tracking-wider text-[#014421] transition-all sm:px-6 sm:text-sm">
            {ctaLabel}
          </Link>
        )}
 </div>

 <button
 type="button"
 aria-label="Toggle menu"
 aria-expanded={isMenuOpen}
 onClick={() => setIsMenuOpen((prev) => !prev)}
 className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#014421]/20 bg-white text-xl font-bold text-[#014421] lg:hidden"
 >
 {isMenuOpen ? '×' : '☰'}
 </button>

 {isMenuOpen && (
 <div className="absolute inset-x-3 top-[calc(100%+0.5rem)] rounded-[22px] border border-[#014421]/20 bg-white p-4 shadow-[0_18px_45px_rgba(1,68,33,0.2)] lg:hidden">
 <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
 {items.map((item) => {
 const href = navLinks[item] ?? '#'
 return (
 <Link key={item} to={href} onClick={() => setIsMenuOpen(false)} className="rounded-full px-3 py-2 text-sm font-black text-[#014421] hover:bg-[#014421]/10">
 {item}
 </Link>
 )
 })}
 {ctaLabel.toLowerCase().includes('donate') ? (
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false)
                  setIsDonateOpen(true)
                }}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-linear-to-b from-[#ffd700] to-[#e0b700] px-4 py-2.5 text-sm font-black text-[#014421]"
              >
                {ctaLabel}
              </button>
            ) : (
              <Link to={ctaHref} onClick={() => setIsMenuOpen(false)} className="mt-2 inline-flex items-center justify-center rounded-full bg-linear-to-b from-[#ffd700] to-[#e0b700] px-4 py-2.5 text-sm font-black text-[#014421]">
                {ctaLabel}
              </Link>
            )}
 </nav>
 </div>
 )}
 </header>
 <DonateModal isOpen={isDonateOpen} onClose={() => setIsDonateOpen(false)} />
 </>
 )
}
