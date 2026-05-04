import Interactive3DCanvas from "@/components/Interactive3DCanvas";

const PROJECTS = [
  {
    id: "01",
    title: "ELabs — Circuit Simulation AI",
    description:
      "A virtual electronics and circuit development platform for designing, simulating, and testing electronic systems. Provides an integrated environment for circuit analysis, prototyping, and validation without physical hardware.",
    tags: ["AI", "Circuit Simulation", "Electronics", "Python"],
    highlight: true,
    link: "#", // ← paste your ELabs link here
  },
  {
    id: "02",
    title: "Notebook Generating AI",
    description:
      "An AI-driven tool capable of generating comprehensive learning books from a single prompt. Leverages NLP to structure content into chapters with explanations and examples, ensuring clarity and relevance across subjects.",
    tags: ["NLP", "AI", "Python", "Content Generation"],
    highlight: false,
    link: "#", // ← paste your Notebook AI link here
  },
  {
    id: "03",
    title: "Smart Attendance System",
    description:
      "Attendance automation using Haarcascade Classifier for real-time face detection. Automatically marks attendance in an Excel sheet — designed for classrooms, offices, and training environments.",
    tags: ["OpenCV", "Face Recognition", "Python", "Automation"],
    highlight: false,
    link: "#", // ← paste your Attendance System link here
  },
  {
    id: "04",
    title: "Roblox Game — Zoro Swordsman",
    description:
      "Round-based multiplayer PvP game on the Roblox platform. Engineered the full game loop in Lua — combat mechanics, round timing, win conditions. Designed all 3D assets in Blender with a unique low-poly art style.",
    tags: ["Lua", "Roblox", "Blender", "Game Dev", "3D Modeling"],
    highlight: true,
    link: "#", // ← paste your Roblox game link here
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      {/* Star background */}
      <div className="absolute inset-0 z-0">
        <Interactive3DCanvas count={220} variant="stars" starScale={0.45} opacityScale={0.35} />
      </div>
      <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

      {/* All content above the stars */}
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "#666" }}>03</span>
          <div className="h-px flex-1 max-w-12 bg-gray-800" />
          <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "#888" }}>Projects</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 reveal">
          Things I've <span style={{ color: "#777777" }}>Built</span>
        </h2>
        <p className="mb-16 max-w-xl reveal" style={{ color: "#a0a0a0" }}>
          A selection of projects spanning AI systems, automation, and creative game development.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative rounded-2xl p-8 border transition-all duration-500 gradient-border reveal block ${
                project.link === "#"
                  ? "cursor-default"
                  : "cursor-pointer hover:scale-[1.01]"
              } ${
                project.highlight
                  ? "bg-black/70 border-gray-700 hover:border-gray-500"
                  : "bg-black/60 border-gray-800 hover:border-gray-700"
              }`}
              style={{
                transitionDelay: `${i * 0.1}s`,
                backdropFilter: "blur(6px)",
                textDecoration: "none",
              }}
              onClick={(e) => { if (project.link === "#") e.preventDefault(); }}
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-xs font-mono" style={{ color: "#555" }}>{project.id}</span>
                <div className="flex items-center gap-2">
                  {project.highlight && (
                    <span className="text-xs font-mono border border-gray-700 rounded-full px-3 py-1" style={{ color: "#888" }}>
                      Featured
                    </span>
                  )}
                  {project.link !== "#" && (
                    <span className="text-xs font-mono border border-gray-600 rounded-full px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: "#aaa" }}>
                      View ↗
                    </span>
                  )}
                  {project.link === "#" && (
                    <span className="text-xs font-mono" style={{ color: "#444" }}>Coming Soon</span>
                  )}
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>

              <p className="text-sm leading-relaxed mb-6" style={{ color: "#a0a0a0" }}>
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono bg-gray-900/80 px-3 py-1 rounded-full border border-gray-800"
                    style={{ color: "#888888" }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.04) 0%, transparent 70%)" }}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
