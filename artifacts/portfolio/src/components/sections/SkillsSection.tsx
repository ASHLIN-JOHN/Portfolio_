import { useEffect, useRef, useState } from "react";

const SKILL_CATEGORIES = [
  {
    category: "AI & Data Science",
    color: "#ffffff",
    skills: [
      { name: "Artificial Intelligence", level: 88 },
      { name: "Machine Learning", level: 85 },
      { name: "Data Science", level: 80 },
      { name: "N8N Workflow", level: 75 },
    ],
  },
  {
    category: "Programming",
    color: "#aaaaaa",
    skills: [
      { name: "Python", level: 92 },
      { name: "Java", level: 82 },
      { name: "C / C++", level: 78 },
      { name: "Lua", level: 70 },
    ],
  },
  {
    category: "Design & Dev",
    color: "#888888",
    skills: [
      { name: "Figma", level: 85 },
      { name: "Graphic Designing", level: 88 },
      { name: "Full Stack (Beginner)", level: 55 },
      { name: "Game Development", level: 72 },
    ],
  },
  {
    category: "Creative Tools",
    color: "#666666",
    skills: [
      { name: "Adobe Photoshop", level: 85 },
      { name: "Adobe Illustrator", level: 80 },
      { name: "Adobe Premiere Pro", level: 72 },
      { name: "Adobe InDesign", level: 68 },
    ],
  },
];

function SkillBar({ name, level, color, visible }: {
  name: string;
  level: number;
  color: string;
  visible: boolean;
}) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-xs text-gray-500 font-mono mb-1.5">
        <span className="text-gray-300">{name}</span>
        <span>{level}%</span>
      </div>
      <div className="h-px bg-gray-900 relative overflow-hidden">
        <div
          className="h-full bg-white transition-all ease-out"
          style={{
            width: visible ? `${level}%` : "0%",
            transitionDuration: "1.2s",
            transitionDelay: "0.2s",
            background: `linear-gradient(90deg, ${color}88, ${color})`,
          }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="relative py-32 px-6" ref={ref}>
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="text-xs font-mono text-gray-600 tracking-widest uppercase">02</span>
          <div className="h-px flex-1 max-w-12 bg-gray-800" />
          <span className="text-xs font-mono text-gray-500 tracking-widest uppercase">Skills</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 reveal">
          Technical
          <span className="text-gray-600"> Arsenal</span>
        </h2>
        <p className="text-gray-500 mb-16 max-w-xl reveal">
          A diverse set of skills spanning AI, programming, design, and beyond.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {SKILL_CATEGORIES.map(({ category, color, skills }, catIdx) => (
            <div key={category} className="reveal" style={{ transitionDelay: `${catIdx * 0.1}s` }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                <h3 className="text-sm font-mono text-gray-400 uppercase tracking-widest">
                  {category}
                </h3>
              </div>
              {skills.map((skill) => (
                <SkillBar key={skill.name} {...skill} color={color} visible={visible} />
              ))}
            </div>
          ))}
        </div>

        {/* Extra skills tags */}
        <div className="mt-16 reveal">
          <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-6">Also proficient in</p>
          <div className="flex flex-wrap gap-3">
            {[
              "Ethical Hacking",
              "Canva",
              "Blender",
              "Docker",
              "Next.js",
              "WhatsApp API",
              "Face Recognition",
              "NLP",
              "OpenCV",
            ].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 text-xs font-mono text-gray-500 border border-gray-800 rounded-full hover:border-gray-600 hover:text-gray-300 transition-colors cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
