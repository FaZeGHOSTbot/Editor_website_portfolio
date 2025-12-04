import { Building2, Zap, Trophy, Sparkles, Tv, Music } from 'lucide-react';

const clients = [
  { name: "PapaPrints", icon: Building2, logo: "papa-prints.png" },
  { name: "Urban Pixel", icon: Sparkles, logo: "urbanpixel.png" },
  { name: "lifetwo.club", icon: Zap, logo: "lifetwo.png" },
  { name: "Delhi Panzers", icon: Trophy, logo: "delhi-panzers.png" },
  { name: "MDMA", icon: Tv, logo: "mdma.png" },
  { name: "StartupTalky", icon: Music, logo: "startuptalky.png" },
];

export default function Clients() {
  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 fade-in-up">
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            They <span className="text-gradient">Paid</span> Me
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Companies smart enough to hire me. Their competitors are jealous.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {clients.map((client, index) => {
            const Icon = client.icon;
            return (
              <div
                key={client.name}
                className="fade-in-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/30 rounded-2xl flex flex-col items-center justify-center p-6 transition-all duration-300 hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-110 cursor-pointer">
                  {client.logo ? (
                    <img
                      src={`/clients/${client.logo}`}
                      alt={client.name + " logo"}
                      className="max-h-12 mb-3 object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <Icon className="w-12 h-12 mb-3 text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
                  )}

                  <span className="text-xs text-center text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                    {client.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block px-8 py-4 bg-purple-900/30 border border-purple-500/50 rounded-xl">
            <p className="text-purple-300 font-medium">
              And about 10+ others who don't want their names here
            </p>
            <p className="text-sm text-gray-500 mt-1">
              (Something about "brand image" and "professional appearance")
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
