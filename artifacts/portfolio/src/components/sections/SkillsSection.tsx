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
    color: "#cccccc",
    skills: [
      { name: "Python", level: 92 },
      { name: "Java", level: 82 },
      { name: "C / C++", level: 78 },
      { name: "Lua", level: 70 },
    ],
  },
  {
    category: "Design & Dev",
    color: "#aaaaaa",
    skills: [
      { name: "Figma", level: 85 },
      { name: "Graphic Designing", level: 88 },
      { name: "Full Stack (Beginner)", level: 55 },
      { name: "Game Development", level: 72 },
    ],
  },
  {
    category: "Creative Tools",
    color: "#888888",
    skills: [
      { name: "Adobe Photoshop", level: 85 },
      { name: "Adobe Illustrator", level: 80 },
      { name: "Adobe Premiere Pro", level: 72 },
      { name: "Adobe InDesign", level: 68 },
    ],
  },
];

function SkillBar({ name, level, color, visible }: {
  name: string; level: number; color: string; visible: boolean;
}) {
  return (
    <div className="mb-5">
      <div className="flex justify-between text-xs font-mono mb-2">
        <span style={{ color: "#d0d0d0" }}>{name}</span>
        <span style={{ color: "#888" }}>{level}%</span>
      </div>
      <div className="h-px bg-gray-800 relative overflow-hidden">
        <div
          className="h-full transition-all ease-out"
          style={{
            width: visible ? `${level}%` : "0%",
            transitionDuration: "1.2s",
            transitionDelay: "0.2s",
            background: `linear-gradient(90deg, ${color}66, ${color})`,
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
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="relative py-32 px-6" ref={ref}>
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="relative max-w-6xl mx-auto">

        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "#666" }}>02</span>
          <div className="h-px flex-1 max-w-12 bg-gray-800" />
          <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "#888" }}>Skills</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 reveal">
          Technical <span style={{ color: "#777777" }}>Arsenal</span>
        </h2>
        <p className="mb-16 max-w-xl reveal" style={{ color: "#a0a0a0" }}>
          A diverse set of skills spanning AI, programming, design, and beyond.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {SKILL_CATEGORIES.map(({ category, color, skills }, catIdx) => (
            <div key={category} className="reveal" style={{ transitionDelay: `${catIdx * 0.1}s` }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                <h3 className="text-sm font-mono uppercase tracking-widest" style={{ color: "#aaaaaa" }}>{category}</h3>
              </div>
              {skills.map((skill) => (
                <SkillBar key={skill.name} {...skill} color={color} visible={visible} />
              ))}
            </div>
          ))}
        </div>

        <div className="mt-16 reveal">
          <p className="text-xs font-mono uppercase tracking-widest mb-6" style={{ color: "#666" }}>Also proficient in</p>
          <div className="flex flex-wrap gap-3">
            {["Ethical Hacking", "Canva", "Blender", "Docker", "Next.js", "WhatsApp API",
              "Face Recognition", "NLP", "OpenCV"].map((tag) => (
              <span key={tag}
                className="px-4 py-2 text-xs font-mono border border-gray-700 rounded-full cursor-default"
                style={{ color: "#999999" }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
