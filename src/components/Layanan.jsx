import { Shield, Home, Grid3x3, Building, ArrowRight } from "lucide-react";
import { services, WHATSAPP_NUMBER } from "../data/siteData";

const iconMap = { Shield, Home, Grid3x3, Building };

export default function Layanan() {
  const getWhatsAppLink = (serviceTitle) => {
    const msg = encodeURIComponent(
      `Halo Bengkel Misdar, saya ingin bertanya tentang layanan ${serviceTitle}. Bisa minta info dan estimasi harganya?`,
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  };

  return (
    <section id="layanan" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-accent/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-3">
            Layanan Kami
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
            Apa yang Kami <span className="text-accent">Kerjakan</span>
          </h2>
          <p className="text-secondary text-lg max-w-2xl mx-auto">
            Melayani berbagai kebutuhan las dan konstruksi baja dengan kualitas
            terbaik dan harga bersaing di Belitung
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="reveal group relative bg-card border border-edge rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-linear-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative p-6 sm:p-8">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      {Icon && <Icon size={24} className="text-accent" />}
                    </div>
                    <h3 className="text-xl font-heading font-bold text-primary group-hover:text-accent transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-secondary text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 text-secondary border border-edge"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <a
                    href={getWhatsAppLink(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-semibold text-sm transition-colors group/cta"
                  >
                    Tanya via WhatsApp
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover/cta:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
