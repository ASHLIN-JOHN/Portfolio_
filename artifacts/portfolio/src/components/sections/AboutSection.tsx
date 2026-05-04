export default function AboutSection() {
  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-gray-700" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="text-xs font-mono text-gray-600 tracking-widest uppercase">01</span>
          <div className="h-px flex-1 max-w-12 bg-gray-800" />
          <span className="text-xs font-mono text-gray-500 tracking-widest uppercase">About</span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div className="reveal-left">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">
              Building the future
              <br />
              <span className="text-gray-500">with intelligence.</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-6 text-lg">
              B.Tech student in{" "}
              <span className="text-white font-medium">
                Artificial Intelligence and Data Science
              </span>{" "}
              at St. Joseph's Institute of Technology, Chennai. Strong skills in
              Python, Java, C, C++, and AI development.
            </p>

            <p className="text-gray-500 leading-relaxed mb-8">
              Experienced in building practical AI systems, automation tools, and
              game development. Fast learner, adaptable, and motivated to contribute
              to high-impact engineering work.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              {[
                { label: "Location", value: "Chennai, India" },
                { label: "Phone", value: "+91 6381698004" },
                { label: "Email", value: "ashlinjohnj@gmail.com" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center gap-4 text-sm">
                  <span className="text-gray-600 font-mono w-20">{label}</span>
                  <div className="h-px w-4 bg-gray-800" />
                  <span className="text-gray-300">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Stats grid */}
          <div className="reveal-right">
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: "5+", label: "Projects Built" },
                { number: "3+", label: "Languages Spoken" },
                { number: "10+", label: "Skills Mastered" },
                { number: "2", label: "Internships" },
              ].map(({ number, label }) => (
                <div
                  key={label}
                  className="gradient-border bg-card rounded-xl p-6 text-center"
                >
                  <div className="text-4xl font-black text-white mb-2">{number}</div>
                  <div className="text-xs text-gray-500 uppercase tracking-widest">{label}</div>
                </div>
              ))}
            </div>

            {/* Links */}
            <div className="mt-6 p-6 gradient-border bg-card rounded-xl">
              <p className="text-xs text-gray-600 uppercase tracking-widest font-mono mb-4">Online Presence</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "LinkedIn", href: "#" },
                  { name: "LeetCode", href: "#" },
                  { name: "SkillRack", href: "#" },
                  { name: "Behance", href: "#" },
                ].map(({ name, href }) => (
                  <a
                    key={name}
                    href={href}
                    className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors group"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-700 group-hover:bg-white transition-colors" />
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
