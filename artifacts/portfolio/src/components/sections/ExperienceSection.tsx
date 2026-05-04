const EXPERIENCE = [
  {
    type: "internship",
    role: "AI & Software Intern",
    company: "Codagam Software Labs Private Limited",
    period: "Nov 2025 — Dec 2026",
    location: "Chennai",
    description:
      "Focused on full-stack development with Next.js, Docker, n8n workflows, and WhatsApp API integration. Developed an AI system to classify WhatsApp messages using voice, image, and text inputs.",
    skills: ["Next.js", "Docker", "n8n", "WhatsApp API", "AI Classification"],
    primary: true,
  },
  {
    type: "internship",
    role: "Graphic Designer Intern",
    company: "Inamigos Foundation",
    period: "May 2025 — Jun 2025",
    location: "Chennai",
    description:
      "Designed logos, posters, and social media creatives aligned with brand guidelines. Used Photoshop, Illustrator, and Canva to deliver professional visuals and collaborated with teams for timely delivery.",
    skills: ["Photoshop", "Illustrator", "Canva", "Brand Design"],
    primary: false,
  },
];

const EDUCATION = [
  {
    degree: "B.Tech — Artificial Intelligence and Data Science",
    institution: "St. Joseph's Institute of Technology, Chennai",
    period: "Current",
    type: "degree",
  },
];

const COURSES = [
  {
    title: "Machine Learning",
    provider: "Infosys Spring Board",
    period: "Oct 2025 — Nov 2025",
  },
  {
    title: "Artificial Intelligence",
    provider: "Infosys Spring Board",
    period: "Sept 2025 — Oct 2025",
  },
  {
    title: "Graphic Designing",
    provider: "Image Creative Education, Adyar",
    period: "Sept 2021 — Jun 2023",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="absolute inset-0 grid-bg opacity-10" />

      <div className="relative max-w-6xl mx-auto">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-16 reveal">
          <span className="text-xs font-mono text-gray-600 tracking-widest uppercase">04</span>
          <div className="h-px flex-1 max-w-12 bg-gray-800" />
          <span className="text-xs font-mono text-gray-500 tracking-widest uppercase">Experience</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-black text-white mb-16 reveal">
          Work &<span className="text-gray-600"> Education</span>
        </h2>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Internships */}
          <div className="lg:col-span-2">
            <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-8 reveal">Internships</p>
            <div className="space-y-6">
              {EXPERIENCE.map((exp, i) => (
                <div
                  key={exp.company}
                  className={`relative rounded-2xl p-8 border reveal gradient-border ${
                    exp.primary
                      ? "bg-card border-gray-700"
                      : "bg-black border-gray-800"
                  }`}
                  style={{ transitionDelay: `${i * 0.15}s` }}
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-px top-10 w-px h-full bg-gradient-to-b from-gray-700 to-transparent" />

                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      <p className="text-gray-400 text-sm mt-1">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-mono text-gray-600">{exp.period}</p>
                      <p className="text-xs text-gray-700 mt-1">{exp.location}</p>
                    </div>
                  </div>

                  <p className="text-gray-500 text-sm leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono text-gray-600 border border-gray-800 rounded-full px-3 py-1"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Courses */}
          <div>
            <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-8 reveal">Education</p>

            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="gradient-border bg-card rounded-2xl p-6 border border-gray-700 mb-6 reveal">
                <p className="text-xs font-mono text-gray-600 mb-3 uppercase tracking-widest">{edu.period}</p>
                <h3 className="text-sm font-bold text-white mb-2 leading-snug">{edu.degree}</h3>
                <p className="text-xs text-gray-500">{edu.institution}</p>
              </div>
            ))}

            <p className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-6 reveal">Courses</p>
            <div className="space-y-4">
              {COURSES.map((course, i) => (
                <div
                  key={course.title}
                  className="flex items-start gap-4 reveal"
                  style={{ transitionDelay: `${i * 0.1}s` }}
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-700 mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-300">{course.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{course.provider}</p>
                    <p className="text-xs font-mono text-gray-700 mt-0.5">{course.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
