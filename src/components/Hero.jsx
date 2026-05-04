import { ArrowRight, ChevronDown, Zap, Users, Calendar } from 'lucide-react';
import { WHATSAPP_LINK } from '../data/siteData';
import { useEffect, useRef } from 'react';

export default function Hero() {
  const sparkContainerRef = useRef(null);

  useEffect(() => {
    const container = sparkContainerRef.current;
    if (!container) return;

    const createSpark = () => {
      const spark = document.createElement('div');
      const size = Math.random() * 4 + 2;
      const startX = 30 + Math.random() * 40;
      const startY = 40 + Math.random() * 20;

      spark.className = 'absolute rounded-full';
      spark.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${startX}%;
        top: ${startY}%;
        background: ${Math.random() > 0.5 ? '#f97316' : '#fbbf24'};
        box-shadow: 0 0 ${size * 2}px ${Math.random() > 0.5 ? '#f97316' : '#fbbf24'};
        --spark-x: ${(Math.random() - 0.5) * 120}px;
        --spark-y: ${-Math.random() * 80 - 20}px;
        animation: spark ${1 + Math.random() * 1.5}s ease-out forwards;
      `;
      container.appendChild(spark);
      setTimeout(() => spark.remove(), 2500);
    };

    const interval = setInterval(createSpark, 200);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-surface via-surface-2 to-surface" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Spark particles */}
      <div ref={sparkContainerRef} className="absolute inset-0 z-10 pointer-events-none overflow-hidden" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 mb-6 animate-fade-in-up">
            <Zap size={14} className="text-accent" />
            <span className="text-sm font-medium text-accent">Bengkel Las Terpercaya di Belitung</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-black text-primary mb-6 leading-[0.95] animate-fade-in-up [animation-delay:0.1s]">
            Ahli Las
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">
              Profesional
            </span>
            <br />
            Kualitas Terjamin
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-secondary max-w-xl mb-8 animate-fade-in-up [animation-delay:0.2s]">
            Spesialis pembuatan pagar, kanopi, teralis, dan konstruksi baja.
            Pengerjaan rapi, material berkualitas, harga bersaing.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-fade-in-up [animation-delay:0.3s]">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-bold text-lg px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5 group"
            >
              Hubungi via WhatsApp
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </a>
            <button
              onClick={() => scrollToSection('portofolio')}
              className="inline-flex items-center justify-center gap-2 border border-edge hover:border-edge-hover text-primary font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-300 hover:bg-white/5"
            >
              Lihat Portofolio
            </button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 sm:gap-12 animate-fade-in-up [animation-delay:0.4s]">
            {[
              { icon: Calendar, value: '15+', label: 'Tahun Pengalaman' },
              { icon: Zap, value: '500+', label: 'Proyek Selesai' },
              { icon: Users, value: '300+', label: 'Klien Puas' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Icon size={20} className="text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-heading font-bold text-primary">{value}</p>
                  <p className="text-sm text-muted">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-xs text-muted tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} className="text-muted" style={{ animation: 'scroll-hint 2s ease-in-out infinite' }} />
      </div>
    </section>
  );
}
