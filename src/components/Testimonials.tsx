import { Star, Quote } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    id: 1,
    name: "Gaurav Easwaramoorthy",
    role: "Owner/Influencer",
    company: "lifetwo.club/onegarv",
    text: "I've worked with Deepanjan for 10 months, and he’s a listener who improves with every iteration. He’s collaborative, creative, and responsible, working late to get it right. He inspires better work and tackles new challenges to make your content shine.",
    rating: 5,
  },
  {
    id: 2,
    name: "Tanushree",
    role: "Social Media Manager",
    company: "*don't know where she works now*",
    text: "Fast, professional, and doesn't ghost me on Slack. The bar was low but they exceeded it.",
    rating: 5,
  },
  {
    id: 3,
    name: "Ranjani Venkataraman",
    role: "Founder",
    company: "PapaPrints",
    text: "Deepanjan transformed our raw footage into a captivating story that resonated with our audience. His attention to detail and creative vision elevated our brand presence significantly.",
    rating: 5,
  },
  {
    id: 4,
    name: "Shouvik",
    role: "Friend",
    company: "N/A",
    text: "Good",
    rating: 1,
  },
];

export default function Testimonials() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = cardRefs.current.map((card, index) => {
      if (!card) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleCards(prev => new Set([...prev, index]));
            }
          });
        },
        { threshold: 0.2 }
      );

      observer.observe(card);
      return observer;
    });

    return () => {
      observers.forEach(observer => observer?.disconnect());
    };
  }, []);

  return (
    <section className="relative py-32 px-4 bg-gradient-to-b from-black via-purple-950/10 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 fade-in-up">
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Don't Take My <span className="text-gradient">Word</span> For It
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Here's what people say when I'm not in the room. Probably.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              ref={el => cardRefs.current[index] = el}
              className={`relative bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/30 rounded-2xl p-8 transform transition-all duration-700 ${
                visibleCards.has(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              } hover:border-purple-500/60 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-105`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <Quote className="absolute top-6 right-6 text-purple-500/20 w-12 h-12" />

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-purple-500 text-purple-500" />
                ))}
              </div>

              <p className="text-lg text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-xl font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">
                    {testimonial.role} • {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
