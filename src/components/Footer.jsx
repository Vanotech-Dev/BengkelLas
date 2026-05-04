import { Flame, MapPin, Phone, Mail } from "lucide-react";

const footerLinks = [
  { label: "Beranda", href: "#home" },
  { label: "Layanan", href: "#layanan" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Tentang", href: "#tentang" },
  { label: "Lokasi", href: "#lokasi" },
];

export default function Footer() {
  const handleClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative bg-surface-2 border-t border-edge">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[2px] bg-linear-to-r from-transparent via-accent/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <Flame size={28} className="text-accent" />
              <div>
                <p className="font-heading font-bold text-lg text-primary leading-none">
                  BENGKEL MISDAR
                </p>
                <p className="text-[10px] tracking-[0.2em] text-muted uppercase">
                  Ahli Las Profesional
                </p>
              </div>
            </div>
            <p className="text-secondary text-sm leading-relaxed max-w-xs">
              Spesialis pembuatan pagar, kanopi, teralis, dan konstruksi baja di
              Belitung. Kualitas terjamin, harga bersaing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-primary mb-4">Menu</h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="text-secondary hover:text-accent text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-primary mb-4">
              Layanan
            </h4>
            <ul className="space-y-2.5 text-secondary text-sm">
              <li>Pagar Besi & Hollow</li>
              <li>Kanopi & Carport</li>
              <li>Teralis & Railing</li>
              <li>Konstruksi Baja</li>
              <li>Las Argon/TIG</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-primary mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-accent shrink-0 mt-0.5" />
                <span className="text-secondary text-sm">
                  Jl. Contoh No. 123, Tanjung Pandan, Belitung
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-accent shrink-0" />
                <span className="text-secondary text-sm">0812-3456-7890</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-accent shrink-0" />
                <span className="text-secondary text-sm">
                  bengkel.misdar@email.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-edge flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted text-sm">
            &copy; {new Date().getFullYear()} Bengkel Misdar. Semua hak
            dilindungi.
          </p>
          <p className="text-muted/60 text-xs">
            Belitung, Bangka Belitung, Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
