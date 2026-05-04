const HOBBIES = [
  { name: "Culinary Cooking", icon: "🍳", desc: "Experimenting with cuisines" },
  { name: "Designing", icon: "✏️", desc: "UI/UX and graphic arts" },
  { name: "Craft Works", icon: "🎨", desc: "Handmade creations" },
  { name: "Gaming", icon: "🎮", desc: "Building and playing games" },
];

const LANGUAGES = [
  { name: "English", level: 5 },
  { name: "Tamil", level: 5 },
];

export default function HobbiesSection() {
  return (
    <section className="relative py-24 px-6">
      <div className="absolute inset-0 grid-bg opacity-10" />
      <div className="relative max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Hobbies */}
          <div>
            <p className="text-xs font-mono uppercase tracking-widest mb-8 reveal" style={{ color: "#666" }}>
              Hobbies & Interests
            </p>
            <div className="grid grid-cols-2 gap-4">
              {HOBBIES.map((hobby, i) => (
                <div key={hobby.name}
                  className="group gradient-border bg-card rounded-2xl p-6 border border-gray-800 hover:border-gray-600 transition-all reveal cursor-default"
                  style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="text-2xl mb-3">{hobby.icon}</div>
                  <p className="text-sm font-medium" style={{ color: "#dddddd" }}>{hobby.name}</p>
                  <p className="text-xs mt-1" style={{ color: "#888" }}>{hobby.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Languages + Extra skills */}
          <div>
            <p className="text-xs font-mono uppercase tracking-widest mb-8 reveal" style={{ color: "#666" }}>Languages</p>
            <div className="space-y-6 mb-12">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="reveal">
                  <div className="flex justify-between text-sm mb-2">
                    <span style={{ color: "#cccccc" }}>{lang.name}</span>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className={`w-2 h-2 rounded-full ${i < lang.level ? "bg-white" : "bg-gray-800"}`} />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs font-mono uppercase tracking-widest mb-6 reveal" style={{ color: "#666" }}>Other Strengths</p>
            <div className="space-y-3">
              {["Mathematics", "Organising Programmes", "Team Collaboration", "Fast Learner"].map((s, i) => (
                <div key={s} className="flex items-center gap-3 reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                  <div className="w-1 h-1 rounded-full bg-gray-600" />
                  <span className="text-sm" style={{ color: "#b0b0b0" }}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
