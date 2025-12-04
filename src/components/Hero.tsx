import { Scissors, Film, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const timersRef = useRef<number[]>([]);

  // create a short sparkle/confetti near the clicked button, then scroll to #about
  function handleSeeMagic(e: React.MouseEvent) {
    const btn = e.currentTarget as HTMLElement;

    // quick button pop
    btn.classList.add('scale-110');
    timersRef.current.push(window.setTimeout(() => btn.classList.remove('scale-110'), 300));

    // create small sparkles
    const rect = btn.getBoundingClientRect();
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.left = `${rect.left + rect.width / 2}px`;
    container.style.top = `${rect.top + rect.height / 2}px`;
    container.style.pointerEvents = 'none';
    container.style.zIndex = '9999';
    document.body.appendChild(container);

    for (let i = 0; i < 8; i++) {
      const s = document.createElement('div');
      s.textContent = '✨';
      s.style.position = 'absolute';
      s.style.opacity = '1';
      s.style.transform = `translate(-50%, -50%) scale(${0.8 + Math.random() * 0.6})`;
      s.style.left = '0px';
      s.style.top = '0px';
      s.style.transition = `transform 700ms cubic-bezier(.2,.8,.2,1), opacity 700ms linear`;
      container.appendChild(s);
      // move to a random direction
      timersRef.current.push(
        window.setTimeout(() => {
          const dx = (Math.random() - 0.5) * 160;
          const dy = -60 - Math.random() * 120;
          s.style.transform = `translate(${dx}px, ${dy}px) scale(${0.6 + Math.random() * 0.8})`;
          s.style.opacity = '0';
        }, 10 + i * 30)
      );
    }

    // remove container after animation
    timersRef.current.push(
      window.setTimeout(() => {
        container.remove();
      }, 900)
    );

    // then smooth-scroll to About section
    timersRef.current.push(
      window.setTimeout(() => {
        const section = document.getElementById('about');
        if (!section) return;
        const headerOffset = 80; // adjust if you have a fixed header
        const top = section.getBoundingClientRect().top + window.pageYOffset - headerOffset;
        window.scrollTo({ top, behavior: 'smooth' });

        // briefly focus + pulse the section for visibility
        section.setAttribute('tabindex', '-1');
        section.focus({ preventScroll: true });
        section.classList.add('ring-4', 'ring-purple-500', 'animate-pulse');
        timersRef.current.push(
          window.setTimeout(() => {
            section.classList.remove('ring-4', 'ring-purple-500', 'animate-pulse');
            section.removeAttribute('tabindex');
          }, 1200)
        );
      }, 350)
    );
  }

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, #9333ea 0%, transparent 50%)`,
          transform: `scale(${1 + scrollY * 0.0005})`,
        }}
      />

      <div className="absolute top-0 left-0 w-full h-full">
        <div className="floating-icon" style={{ top: '10%', left: '10%' }}>
          <Film className="text-purple-500 opacity-20" size={40} />
        </div>
        <div className="floating-icon" style={{ top: '20%', right: '15%', animationDelay: '1s' }}>
          <Scissors className="text-purple-400 opacity-20" size={35} />
        </div>
        <div className="floating-icon" style={{ bottom: '15%', left: '15%', animationDelay: '2s' }}>
          <Sparkles className="text-purple-600 opacity-20" size={45} />
        </div>
        <div className="floating-icon" style={{ top: '60%', right: '10%', animationDelay: '0.5s' }}>
          <Film className="text-purple-500 opacity-20" size={38} />
        </div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="fade-in-up">
          <div className="inline-block mb-6">
            <span className="px-6 py-2 bg-purple-900/30 border border-purple-500/50 rounded-full text-purple-300 text-sm font-medium animate-pulse-glow">
              Yeah, I Cut Videos For A Living
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span className="text-gradient">I Make Boring</span>
            <br />
            <span className="text-white">Look Brilliant</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Professional video editor who somehow turns your raw footage into content that doesn't make people scroll past. Revolutionary, I know.
          </p>

          <button
            onClick={(e) => handleSeeMagic(e)}
            className="group px-8 py-4 bg-purple-600 hover:bg-purple-700 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50 relative overflow-visible"
          >
            a lil bit of scroll
            <span className="inline-block ml-2 transform group-hover:translate-x-2 transition-transform">→</span>
          </button>
        </div>

        <div className="mt-20 animate-bounce">
          <div className="w-6 h-10 border-2 border-purple-500 rounded-full mx-auto flex justify-center">
            <div className="w-1 h-3 bg-purple-500 rounded-full mt-2 animate-scroll-indicator" />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}
