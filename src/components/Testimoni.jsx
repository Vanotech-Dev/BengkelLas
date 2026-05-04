import { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../data/siteData";

export default function Testimoni() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isAutoPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isAutoPlaying]);

  const goTo = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const next = () => goTo((currentIndex + 1) % testimonials.length);
  const prev = () =>
    goTo((currentIndex - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimoni" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-3">
            Testimoni
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
            Kata <span className="text-accent">Klien</span> Kami
          </h2>
          <p className="text-secondary text-lg max-w-2xl mx-auto">
            Apa kata mereka yang sudah mempercayakan pekerjaan lasnya kepada
            kami
          </p>
        </div>

        <div className="max-w-3xl mx-auto reveal">
          <div className="relative bg-card border border-edge rounded-2xl p-8 sm:p-10 mb-8">
            <div className="absolute -top-5 left-8">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center shadow-lg shadow-accent/30">
                <Quote size={20} className="text-white" />
              </div>
            </div>

            <div className="flex items-center gap-1 mb-5 pt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={
                    i < testimonials[currentIndex].rating
                      ? "text-star fill-star"
                      : "text-muted"
                  }
                />
              ))}
            </div>

            <blockquote className="text-primary text-lg sm:text-xl leading-relaxed mb-6 min-h-[80px]">
              &ldquo;{testimonials[currentIndex].text}&rdquo;
            </blockquote>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                <span className="text-accent font-heading font-bold text-lg">
                  {testimonials[currentIndex].name.charAt(0)}
                </span>
              </div>
              <div>
                <p className="font-heading font-bold text-primary">
                  {testimonials[currentIndex].name}
                </p>
                <p className="text-muted text-sm">
                  {testimonials[currentIndex].project} —{" "}
                  {testimonials[currentIndex].location}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="p-2.5 rounded-xl bg-card border border-edge hover:border-accent/30 text-secondary hover:text-accent transition-all"
                aria-label="Sebelumnya"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="p-2.5 rounded-xl bg-card border border-edge hover:border-accent/30 text-secondary hover:text-accent transition-all"
                aria-label="Berikutnya"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`transition-all duration-300 rounded-full ${
                    index === currentIndex
                      ? "w-8 h-2.5 bg-accent"
                      : "w-2.5 h-2.5 bg-muted/30 hover:bg-muted/60"
                  }`}
                  aria-label={`Testimoni ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
