const PROJECTS = [
  {
    id: "01",
    title: "ELabs — Circuit Simulation AI",
    description:
      "A virtual electronics and circuit development platform for designing, simulating, and testing electronic systems. Provides an integrated environment for circuit analysis, prototyping, and validation without physical hardware.",
    tags: ["AI", "Circuit Simulation", "Electronics", "Python"],
    highlight: true,
  },
  {
    id: "02",
    title: "Notebook Generating AI",
    description:
      "An AI-driven tool capable of generating comprehensive learning books from a single prompt. Leverages NLP to structure content into chapters with explanations and examples, ensuring clarity and relevance across subjects.",
    tags: ["NLP", "AI", "Python", "Content Generation"],
    highlight: false,
  },
  {
    id: "03",
    title: "Smart Attendance System",
    description:
      "Attendance automation using Haarcascade Classifier for real-time face detection. Automatically marks attendance in an Excel sheet — designed for classrooms, offices, and training environments.",
    tags: ["OpenCV", "Face Recognition", "Python", "Automation"],
    highlight: false,
  },
  {
    id: "04",
    title: "Roblox Game — Zoro Swordsman",
    description:
      "Round-based multiplayer PvP game on the Roblox platform. Engineered the full game loop in Lua — combat mechanics, round timing, win conditions. Designed all 3D assets in Blender with a unique low-poly art style.",
    tags: ["Lua", "Roblox", "Blender", "Game Dev", "3D Modeling"],
    highlight: true,
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />

      {/* Decorative vertical line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-800 to-transparent hidden md:block" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="text-xs font-mono text-gray-600 tracking-widest uppercase">03</span>
          <div className="h-px flex-1 max-w-12 bg-gray-800" />
          <span className="text-xs font-mono text-gray-500 tracking-widest uppercase">Projects</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 reveal">
          Things I've
          <span className="text-gray-600"> Built</span>
        </h2>
        <p className="text-gray-500 mb-16 max-w-xl reveal">
          A selection of projects spanning AI systems, automation, and creative game development.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              className={`group relative rounded-2xl p-8 border transition-all duration-500 cursor-pointer reveal gradient-border ${
                project.highlight
                  ? "bg-card border-gray-700 hover:border-gray-500"
                  : "bg-black border-gray-800 hover:border-gray-700"
              }`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Project number */}
              <div className="flex items-start justify-between mb-6">
                <span className="text-xs font-mono text-gray-700 tracking-widest">
                  {project.id}
                </span>
                {project.highlight && (
                  <span className="text-xs font-mono text-gray-500 border border-gray-800 rounded-full px-3 py-1">
                    Featured
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gray-100 transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-gray-600 bg-gray-900 px-3 py-1 rounded-full border border-gray-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.02) 0%, transparent 70%)" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
