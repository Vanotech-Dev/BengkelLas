import { Award, Wrench, Clock, ShieldCheck } from "lucide-react";

export default function Tentang() {
  const highlights = [
    { icon: Award, value: "15+", label: "Tahun Pengalaman" },
    { icon: Wrench, value: "8", label: "Tukang Las Ahli" },
    { icon: Clock, value: "24/7", label: "Layanan Darurat" },
    { icon: ShieldCheck, value: "100%", label: "Garansi Pekerjaan" },
  ];

  return (
    <section id="tentang" className="relative py-20 sm:py-28 bg-surface-2/50">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-edge to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image placeholder */}
          <div className="reveal">
            <div className="relative">
              <div className="aspect-4/3 rounded-2xl overflow-hidden bg-card border border-edge flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Wrench size={36} className="text-accent/40" />
                  </div>
                  <p className="text-muted text-sm">Foto Bengkel Misdar</p>
                  <p className="text-muted/60 text-xs mt-1">
                    Ganti dengan foto asli bengkel
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-4 sm:-right-6 glass rounded-xl p-4 sm:p-5 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-accent/30">
                    <Award size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-heading font-bold text-primary">
                      15+
                    </p>
                    <p className="text-muted text-sm">Tahun Berdiri</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="reveal">
            <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-3">
              Tentang Kami
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-primary mb-6">
              Bengkel Las <span className="text-accent">Terpercaya</span> di
              Belitung
            </h2>

            <div className="space-y-4 text-secondary leading-relaxed mb-8">
              <p>
                <strong className="text-primary">Bengkel Misdar</strong> telah
                melayani kebutuhan las dan konstruksi baja masyarakat Belitung
                selama lebih dari 15 tahun. Berdiri sejak tahun 2010, kami telah
                menyelesaikan ratusan proyek mulai dari pagar rumah hingga
                konstruksi baja komersial.
              </p>
              <p>
                Dengan tim tukang las berpengalaman dan peralatan modern, kami
                menjamin setiap pekerjaan dikerjakan dengan standar kualitas
                tinggi. Kami menggunakan material pilihan dan teknik pengelasan
                yang tepat untuk memastikan hasil yang kokoh, rapi, dan tahan
                lama.
              </p>
              <p>
                Kepuasan klien adalah prioritas utama kami. Setiap proyek
                dilengkapi dengan garansi pekerjaan dan konsultasi gratis untuk
                memastikan hasil sesuai harapan.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {highlights.map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="bg-card border border-edge rounded-xl p-4 hover:border-accent/20 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                      <Icon size={20} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-xl font-heading font-bold text-primary">
                        {value}
                      </p>
                      <p className="text-muted text-xs">{label}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
