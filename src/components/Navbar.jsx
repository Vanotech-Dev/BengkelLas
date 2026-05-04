import { useState, useEffect } from 'react';
import { Menu, X, Flame } from 'lucide-react';

const navLinks = [
  { href: '#home', label: 'Beranda' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#tentang', label: 'Tentang' },
  { href: '#lokasi', label: 'Lokasi' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((link) => link.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/90 backdrop-blur-xl border-b border-edge shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
          {/* Logo */}
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center gap-2.5 group">
            <div className="relative">
              <Flame size={scrolled ? 26 : 30} className="text-accent transition-all duration-300 group-hover:text-accent-hover" />
              <div className="absolute inset-0 bg-accent/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-bold text-lg leading-none tracking-wide text-primary">BENGKEL MISDAR</span>
              <span className="text-[10px] tracking-[0.2em] text-muted uppercase">Ahli Las Profesional</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-4 py-2 font-medium text-sm transition-colors duration-200 rounded-lg ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-accent'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {link.label}
                {activeSection === link.href.replace('#', '') && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-accent rounded-full" />
                )}
              </a>
            ))}
          </div>

          {/* CTA Desktop */}
          <a
            href={`https://wa.me/6281234567890?text=${encodeURIComponent('Halo Bengkel Misdar, saya tertarik dengan layanan bengkel las Anda.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-accent/25"
          >
            Hubungi Kami
          </a>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 text-secondary hover:text-primary transition-colors" aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="bg-surface-2/95 backdrop-blur-xl border-t border-edge px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                activeSection === link.href.replace('#', '')
                  ? 'text-accent bg-accent/10'
                  : 'text-secondary hover:text-primary hover:bg-white/5'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={`https://wa.me/6281234567890?text=${encodeURIComponent('Halo Bengkel Misdar, saya tertarik dengan layanan bengkel las Anda.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-accent hover:bg-accent-hover text-white font-semibold py-3 rounded-lg mt-3 transition-colors"
          >
            Hubungi via WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}
