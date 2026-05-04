export default function ContactSection() {
  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(255,255,255,0.02) 0%, transparent 70%)" }} />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-16 reveal">
          <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "#666" }}>05</span>
          <div className="h-px w-12 bg-gray-800" />
          <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "#888" }}>Contact</span>
        </div>

        <h2 className="text-5xl md:text-7xl font-black text-white mb-6 glow-subtle reveal">Let's Connect</h2>
        <p className="text-lg mb-12 max-w-lg mx-auto reveal" style={{ color: "#a0a0a0" }}>
          Open to opportunities, collaborations, and conversations. Feel free to reach out.
        </p>

        <div className="reveal mb-16">
          <a href="mailto:ashlinjohnj@gmail.com"
            className="group inline-flex items-center gap-4 text-white border border-gray-600 rounded-full px-10 py-5 text-lg font-medium hover:border-white hover:bg-white hover:text-black transition-all duration-300">
            <span className="font-mono text-sm" style={{ color: "#888" }}>→</span>
            ashlinjohnj@gmail.com
          </a>
        </div>

        <div className="flex items-center justify-center gap-8 reveal">
          {[
            { name: "LinkedIn", desc: "Professional" },
            { name: "LeetCode", desc: "Competitive" },
            { name: "SkillRack", desc: "Learning" },
            { name: "Behance", desc: "Creative" },
          ].map(({ name, desc }) => (
            <div key={name} className="text-center group cursor-pointer">
              <div className="w-12 h-12 rounded-full border border-gray-700 flex items-center justify-center mx-auto mb-2 group-hover:border-gray-400 transition-colors">
                <div className="w-2 h-2 rounded-full bg-gray-600 group-hover:bg-white transition-colors" />
              </div>
              <p className="text-xs group-hover:text-white transition-colors" style={{ color: "#bbbbbb" }}>{name}</p>
              <p className="text-xs" style={{ color: "#666" }}>{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-12 border-t border-gray-900 reveal">
          <div className="flex items-center justify-center gap-3 text-sm" style={{ color: "#777" }}>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-600 animate-pulse" />
            <span>Chennai, India</span>
            <div className="w-px h-4 bg-gray-800" />
            <span className="font-mono">+91 6381698004</span>
          </div>
        </div>
      </div>
    </section>
  );
}
