import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Layanan from './components/Layanan';
import Portofolio from './components/Portofolio';
import Testimoni from './components/Testimoni';
import Tentang from './components/Tentang';
import Lokasi from './components/Lokasi';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // Stop observing once visible
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    const observeElements = () => {
      const revealElements = document.querySelectorAll(".reveal:not(.visible)");
      revealElements.forEach((el) => observer.observe(el));
    };

    // Initial observation
    observeElements();

    // Use MutationObserver to watch for new .reveal elements (like after filtering)
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="grain-overlay min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Layanan />
        <Portofolio />
        <Testimoni />
        <Tentang />
        <Lokasi />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
