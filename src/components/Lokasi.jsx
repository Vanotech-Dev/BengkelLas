import { MapPin, Clock, Phone } from "lucide-react";
import { WHATSAPP_LINK } from "../data/siteData";

export default function Lokasi() {
  return (
    <section id="lokasi" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-3">
            Lokasi
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
            Temukan <span className="text-accent">Kami</span>
          </h2>
          <p className="text-secondary text-lg max-w-2xl mx-auto">
            Kunjungi bengkel kami atau hubungi langsung melalui WhatsApp
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Map */}
          <div className="lg:col-span-3 reveal">
            <div className="aspect-16/10 rounded-2xl overflow-hidden bg-card border border-edge">
              <div className="w-full h-full flex items-center justify-center bg-linear-to-br from-surface-3 via-card to-surface-2">
                <div className="text-center p-8">
                  <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <MapPin size={32} className="text-accent/40" />
                  </div>
                  <p className="text-primary font-heading font-bold text-lg mb-2">
                    Google Maps
                  </p>
                  <p className="text-muted text-sm max-w-xs mx-auto">
                    Placeholder — ganti dengan embed Google Maps lokasi Bengkel
                    Misdar di Belitung
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2 reveal">
            <div className="space-y-5">
              <div className="bg-card border border-edge rounded-xl p-5 hover:border-accent/20 transition-colors group">
                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <MapPin size={20} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-primary mb-1">
                      Alamat
                    </h4>
                    <p className="text-secondary text-sm leading-relaxed">
                      Jl. Contoh No. 123
                      <br />
                      Tanjung Pandan, Belitung
                      <br />
                      Bangka Belitung, Indonesia
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-edge rounded-xl p-5 hover:border-accent/20 transition-colors group">
                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Clock size={20} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-primary mb-1">
                      Jam Operasional
                    </h4>
                    <div className="text-secondary text-sm space-y-0.5">
                      <p>
                        Senin – Sabtu:{" "}
                        <span className="text-primary">08.00 – 17.00</span>
                      </p>
                      <p>
                        Minggu: <span className="text-accent">Tutup</span>
                      </p>
                      <p className="text-muted text-xs mt-1">
                        * Layanan darurat tersedia 24/7
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-card border border-edge rounded-xl p-5 hover:border-accent/20 transition-colors group">
                <div className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <Phone size={20} className="text-accent" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-primary mb-1">
                      Telepon / WhatsApp
                    </h4>
                    <p className="text-secondary text-sm">0812-3456-7890</p>
                    <p className="text-muted text-xs mt-1">
                      Klik tombol WhatsApp untuk langsung chat
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-accent hover:bg-accent-hover text-white font-bold py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat via WhatsApp Sekarang
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
