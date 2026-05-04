export default function AboutSection() {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-gray-700" />

      <div className="relative max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "#666" }}>01</span>
          <div className="h-px flex-1 max-w-12 bg-gray-800" />
          <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "#888" }}>About</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="reveal-left">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Building the future
              <br />
              <span style={{ color: "#888888" }}>with intelligence.</span>
            </h2>

            <p className="leading-relaxed mb-6 text-lg" style={{ color: "#c0c0c0" }}>
              B.Tech student in{" "}
              <span className="text-white font-medium">Artificial Intelligence and Data Science</span>{" "}
              at St. Joseph's Institute of Technology, Chennai. Strong skills in
              Python, Java, C, C++, and AI development.
            </p>

            <p className="leading-relaxed mb-8" style={{ color: "#a0a0a0" }}>
              Experienced in building practical AI systems, automation tools, and
              game development. Fast learner, adaptable, and motivated to contribute
              to high-impact engineering work.
            </p>

            <div className="space-y-3">
              {[
                { label: "Location", value: "Chennai, India" },
                { label: "Phone", value: "+91 6381698004" },
                { label: "Email", value: "ashlinjohnj@gmail.com" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center gap-4 text-sm">
                  <span className="font-mono w-20" style={{ color: "#666" }}>{label}</span>
                  <div className="h-px w-4 bg-gray-700" />
                  <span style={{ color: "#d0d0d0" }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="reveal-right">
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: "5+", label: "Projects Built" },
                { number: "3+", label: "Languages Spoken" },
                { number: "10+", label: "Skills Mastered" },
                { number: "2", label: "Internships" },
              ].map(({ number, label }) => (
                <div key={label} className="gradient-border bg-card rounded-xl p-6 text-center border border-gray-800">
                  <div className="text-4xl font-black text-white mb-2">{number}</div>
                  <div className="text-xs uppercase tracking-widest font-mono" style={{ color: "#888" }}>{label}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-6 gradient-border bg-card rounded-xl border border-gray-800">
              <p className="text-xs uppercase tracking-widest font-mono mb-4" style={{ color: "#666" }}>Online Presence</p>
              <div className="grid grid-cols-2 gap-3">
                {["LinkedIn", "LeetCode", "SkillRack", "Behance"].map((name) => (
                  <a key={name} href="#"
                    className="flex items-center gap-2 text-sm transition-colors group"
                    style={{ color: "#b0b0b0" }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-white transition-colors" />
                    {name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
