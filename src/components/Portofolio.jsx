import { useState } from "react";
import { X, ZoomIn, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { portfolioItems, categories } from "../data/siteData";

export default function Portofolio() {
  const [activeFilter, setActiveFilter] = useState("semua");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredItems =
    activeFilter === "semua"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "";
  };

  const nextImage = () =>
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length);
  const prevImage = () =>
    setLightboxIndex(
      (prev) => (prev - 1 + filteredItems.length) % filteredItems.length,
    );

  return (
    <section
      id="portofolio"
      className="relative py-20 sm:py-28 bg-surface-2/50"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-edge to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 reveal">
          <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-3">
            Portofolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
            Hasil <span className="text-accent">Pekerjaan</span> Kami
          </h2>
          <p className="text-secondary text-lg max-w-2xl mx-auto">
            Lihat contoh pekerjaan yang sudah kami selesaikan untuk klien di
            seluruh Belitung
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 reveal">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                activeFilter === cat.id
                  ? "bg-accent text-white shadow-lg shadow-accent/25"
                  : "bg-card text-secondary border border-edge hover:border-accent/30 hover:text-primary"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div 
          key={activeFilter}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="reveal group relative rounded-2xl overflow-hidden cursor-pointer bg-card border border-edge hover:border-accent/30 transition-all duration-500 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1"
              onClick={() => openLightbox(index)}
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <div className="absolute inset-0 bg-linear-to-br from-surface-3 via-card to-surface-2 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-3">
                      <ZoomIn size={28} className="text-accent/40" />
                    </div>
                    <p className="text-muted text-xs font-medium">
                      Foto {item.category}
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                    <ZoomIn size={16} className="text-white" />
                    <span className="text-white text-sm font-medium">
                      Lihat Detail
                    </span>
                  </div>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="bg-accent/90 text-white text-xs font-semibold px-3 py-1 rounded-full capitalize">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-heading font-bold text-primary mb-1 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 text-muted text-sm">
                  <MapPin size={13} />
                  <span>{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-9999 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowRight") nextImage();
            if (e.key === "ArrowLeft") prevImage();
          }}
          tabIndex={0}
          role="dialog"
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            aria-label="Tutup"
          >
            <X size={24} />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                aria-label="Sebelumnya"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 z-10 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                aria-label="Berikutnya"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-16/10 rounded-xl overflow-hidden bg-card border border-edge flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <ZoomIn size={36} className="text-accent/50" />
                </div>
                <p className="text-secondary text-lg font-heading font-bold">
                  {filteredItems[lightboxIndex]?.title}
                </p>
                <p className="text-muted text-sm mt-1">
                  Foto placeholder — ganti dengan foto asli
                </p>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="text-lg font-heading font-bold text-white">
                {filteredItems[lightboxIndex]?.title}
              </h3>
              <p className="text-secondary text-sm flex items-center justify-center gap-1.5 mt-1">
                <MapPin size={13} />
                {filteredItems[lightboxIndex]?.location}
              </p>
              <p className="text-muted text-sm mt-1">
                {lightboxIndex + 1} / {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
