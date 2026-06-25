import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'الرئيسية', href: '#hero' },
  { label: 'المميزات', href: '#features' },
  { label: 'الدروس', href: '#how-it-works' },
  { label: 'الأسعار', href: '#pricing' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
        scrolled
          ? 'bg-[rgba(5,3,1,0.85)] backdrop-blur-[20px] py-[10px]'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container-main flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="flex items-center gap-1.5"
        >
          <span className="text-text-muted text-lg">&#9822;</span>
          <span className="font-cairo font-bold text-2xl text-accent-gold">رقعة</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="font-cairo font-medium text-sm text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#pricing"
            onClick={(e) => handleLinkClick(e, '#pricing')}
            className="font-cairo font-semibold text-sm bg-accent-gold text-bg-void px-5 py-2 rounded-lg hover:bg-accent-gold-light transition-colors duration-200 shadow-btn hover:shadow-btn-hover"
          >
            ابدأ الآن
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-text-primary p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[rgba(5,3,1,0.95)] backdrop-blur-[20px] border-t border-border-subtle">
          <div className="container-main py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-cairo font-medium text-base text-text-secondary hover:text-text-primary transition-colors duration-200 py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#pricing"
              onClick={(e) => handleLinkClick(e, '#pricing')}
              className="font-cairo font-semibold text-sm bg-accent-gold text-bg-void px-5 py-2.5 rounded-lg hover:bg-accent-gold-light transition-colors duration-200 text-center"
            >
              ابدأ الآن
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
