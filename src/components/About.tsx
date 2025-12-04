import { Award, Zap, Target } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="fade-in-up">
            <div className="relative inline-block mb-12">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur-2xl opacity-40" />
              <div className="relative bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/50 rounded-3xl p-2 overflow-hidden">
                {/* Image: put your photo at `public/me.jpg` or change the src to a hosted URL */}
                <div className="aspect-square rounded-2xl overflow-hidden bg-gray-800">
                  <img
                    src="/me.jpg"
                    alt="Deepanjan Saha"
                    className="w-full h-full object-cover block"
                    onError={(e) => {
                      // If image fails to load, remove src to show fallback initials
                      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                      // @ts-ignore
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-white text-8xl font-black">
                    DS
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="inline-block mb-6">
              <span className="px-6 py-2 bg-purple-900/30 border border-purple-500/50 rounded-full text-purple-300 text-sm font-medium">
                Behind The Cuts
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
              Hey, I'm <span className="text-gradient">Deepanjan Saha</span>
            </h2>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              Professional video editor with an unhealthy obsession with perfect cuts and frame-perfect timing. I've spent thousands of hours staring at timelines so you don't have to.
            </p>

            <p className="text-lg text-gray-400 mb-12 leading-relaxed">
              What started as "I'll just edit this one video" has somehow turned into a full-time mission to make the world's media less boring. I specialize in commercials, corporate, podcasts, events and social content that actually makes people stop scrolling.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <Award className="w-6 h-6 text-purple-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Award-Winning Work</h3>
                  <p className="text-gray-400">Multiple recognition for creative excellence and technical mastery</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Zap className="w-6 h-6 text-purple-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Fast Turnarounds</h3>
                  <p className="text-gray-400">Efficient workflows without compromising quality. I move quick.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Target className="w-6 h-6 text-purple-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Results-Focused</h3>
                  <p className="text-gray-400">Every edit serves a purpose. Every frame matters. No fluff.</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <div className="text-center">
                <div className="text-3xl font-black text-purple-500 mb-1">1000+</div>
                <p className="text-sm text-gray-400">Videos Delivered</p>
              </div>
              <div className="w-px bg-purple-500/20" />
              <div className="text-center">
                <div className="text-3xl font-black text-purple-500 mb-1">5M+</div>
                <p className="text-sm text-gray-400">Views Generated (actually i didn't count)
                </p>
              </div>
              <div className="w-px bg-purple-500/20" />
              <div className="text-center">
                <div className="text-3xl font-black text-purple-500 mb-1">4+</div>
                <p className="text-sm text-gray-400">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
