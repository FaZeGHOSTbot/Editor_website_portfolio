import { Mail, Twitter, Instagram, Linkedin, Youtube, Send } from 'lucide-react';
import { useState } from 'react';
import ContactModal from './ContactModal';

const socials = [
  { name: 'Email', icon: Mail, url: 'mailto:deepanjan.yes@gmail.com', handle: 'deepanjan.yes@gmail.com' },
  { name: 'Twitter', icon: Twitter, url: '#', handle: '@videocuts' },
  { name: 'Instagram', icon: Instagram, url: 'https://www.instagram.com/drip.luci/', handle: '@drip.luci' },
  { name: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/deepanjan-saha-ds', handle: '/in/deepanjan-saha-ds' },
  { name: 'YouTube', icon: Youtube, url: 'https://www.youtube.com/@LucifeRing', handle: '@LucifeRing' },
];

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-black to-purple-950/20">
      <div className="max-w-4xl mx-auto text-center">
        <div className="fade-in-up">
          <div className="inline-block mb-8">
            <Send className="w-16 h-16 text-purple-500 animate-pulse-glow" />
          </div>

          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Let's <span className="text-gradient">Create Magic</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Got footage that needs saving? Let's talk. I promise to respond within 24 hours.
            <span className="block mt-2 text-sm italic text-gray-500">
              (Unless I'm in a render queue spiral. Then maybe 48.)
            </span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
            {socials.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  className="fade-in-up group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/30 rounded-xl p-6 transition-all duration-300 hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-110 cursor-pointer">
                    <Icon className="w-8 h-8 mx-auto mb-3 text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
                    <div className="text-sm font-medium text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      {social.name}
                    </div>
                    <div className="text-xs text-gray-600 mt-1 truncate">
                      {social.handle}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="group px-10 py-5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl text-lg font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50"
          >
            Start Your Project
            <span className="inline-block ml-3 transform group-hover:translate-x-2 transition-transform">→</span>
          </button>

          <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

          <p className="mt-8 text-gray-500 text-sm">
            Rates start at "more than free" and go up from there
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-32 pt-12 border-t border-purple-500/20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm">
          <p>© 2025 Deepanjan's Editor Portfolio. All cuts reserved.</p>
          <p className="italic">Made with caffeine, deadlines, and a concerning amount of keyboard shortcuts.</p>
        </div>
      </div>
    </section>
  );
}
