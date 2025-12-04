import { Play, Clock, Eye, X } from 'lucide-react';
import { useState } from 'react';

type Project = {
  id: number;
  title: string;
  description: string;
  duration: string;
  views: string;
  color: string;
  videoUrl?: string;
  poster?: string;
};

const projects: Project[] = [
  {
    id: 1,
    title: "Brand Campaign That Actually Worked",
    description: "Convinced people to buy stuff they didn't need. You're welcome, capitalism.",
    duration: "0:16",
    views: "100K",
    color: "from-purple-600 to-pink-600",
    videoUrl: "https://res.cloudinary.com/drzutl9jv/video/upload/v1764529336/Jam_promo_zaukzw.mp4",
    poster: "https://res.cloudinary.com/drzutl9jv/video/upload/so_1/v1764529336/Jam_promo_zaukzw.jpg",
  },
  {
    id: 2,
    title: "Event Promotion (Because Chaos Needs Design)",
    description: "Turned a 'bro we need this in one hour' crisis into a poster so good the event actually looked legitimate.",
    duration: "0:12",
    views: "200K",
    color: "from-blue-600 to-purple-600",
    videoUrl: "https://res.cloudinary.com/drzutl9jv/video/upload/v1764530473/ravigupta4_wpsypz.mp4",
    poster: "https://res.cloudinary.com/drzutl9jv/video/upload/so_6/v1764530473/ravigupta4_wpsypz.jpg",
  },
  {
    id: 3,
    title: "Talking Head Rescue Mission",
    description: "Turned an awkward monologue into a surprisingly watchable video. Even added subtitles so viewers wouldn’t suffer alone.",
    duration: "0:26",
    views: "30K",
    color: "from-pink-600 to-purple-600",
    videoUrl: "https://res.cloudinary.com/drzutl9jv/video/upload/v1764530391/codecollapse_ynwtdg.mp4",
    poster: "https://res.cloudinary.com/drzutl9jv/video/upload/so_10.5/v1764530391/codecollapse_ynwtdg.jpg",
  },
  {
    id: 4,
    title: "Influencer Video (Because the Algorithm Demanded It)",
    description: "Took a 1-minute rant filmed at 3AM and turned it into an engaging, aesthetic, algorithm-approved piece of content. You're welcome, internet.",
    duration: "1:09",
    views: "1M",
    color: "from-purple-600 to-indigo-600",
    videoUrl: "https://res.cloudinary.com/drzutl9jv/video/upload/v1764530385/THIS_is_ME_ecaasv.mp4",
    poster: "https://res.cloudinary.com/drzutl9jv/video/upload/so_27/v1764530385/THIS_is_ME_ecaasv.jpg",
  },
];

export default function WorkShowcase() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 fade-in-up">
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            The <span className="text-gradient">Proof</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Because saying "I'm good" isn't enough. Here's where I show off.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => project.videoUrl && setSelectedProject(project)}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-80 transition-opacity duration-300 ${hoveredId === project.id ? 'opacity-100' : ''}`} />

              <div className="relative w-full flex items-center justify-center p-8">
                <div className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-all duration-300 ${hoveredId === project.id ? 'bg-black/20' : ''}`} />

                {/* thumbnail: show poster centered and preserve aspect ratio; low transparency */}
                {project.poster && (
                  <img
                    src={project.poster}
                    alt={project.title + ' thumbnail'}
                    className="relative z-0 max-h-60 w-auto object-contain opacity-95 transition-opacity duration-300 group-hover:opacity-100 mx-auto"
                  />
                )}

                <div className="relative z-10 text-center">
                  <div className={`mb-4 transform transition-all duration-300 ${hoveredId === project.id ? 'scale-110' : 'scale-100'}`}>
                    <Play className="w-20 h-20 mx-auto text-white drop-shadow-2xl" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-sm text-gray-200 mb-4 transition-opacity duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-center gap-6 text-sm">
                    <span className="flex items-center gap-2">
                      <Clock size={16} />
                      {project.duration}
                    </span>
                    <span className="flex items-center gap-2">
                      <Eye size={16} />
                      {project.views}
                    </span>
                  </div>
                </div>
              </div>

              <div className={`absolute inset-0 border-4 border-transparent transition-colors duration-300 rounded-2xl ${hoveredId === project.id ? 'border-white/30' : ''}`} />
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-500 italic">
            Actual footage available upon request. Or just trust me, I'm a professional.
          </p>
        </div>
      </div>

      {/* Modal for video playback */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute right-2 top-2 z-20 rounded-full bg-white/10 p-2 hover:bg-white/20"
              aria-label="Close video"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            <div className="bg-black rounded-xl overflow-hidden flex items-center justify-center">
              <video
                className="w-auto max-w-full max-h-[80vh] h-auto object-contain bg-black mx-auto block"
                controls
                autoPlay
                poster={selectedProject.poster}
              >
                {selectedProject.videoUrl && (
                  <source src={selectedProject.videoUrl} type="video/mp4" />
                )}
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
