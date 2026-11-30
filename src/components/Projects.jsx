const projects = [
  {
    number: "01",
    name: "PayResolve",
    category: "Fintech Application",
    description:
      "A payment dispute management system designed to help manage, track and resolve payment-related disputes through a structured workflow.",
    technologies: ["React", "Spring Boot", "PostgreSQL"],
    github: "https://github.com/Wrench522/Payment-Dispute-Management-System",
    featured: true
  },
  {
    number: "02",
    name: "MediCare",
    category: "Healthcare Management",
    description:
      "A hospital management application built to support the organization of healthcare information and administrative workflows.",
    technologies: ["Python", "Flask", "SQLAlchemy", "PostgreSQL"],
    github: "https://github.com/Wrench522/MediCare-Hospital-Management-System"
  },
  {
    number: "03",
    name: "Face Recognition Attendance",
    category: "Computer Vision",
    description:
      "An attendance management system that uses facial recognition to identify registered students and record attendance.",
    technologies: ["Python", "Flask", "OpenCV", "SQLite"],
    github: "https://github.com/Wrench522/face-attendance-system"
  },
  {
    number: "04",
    name: "Nova AI Chatbot",
    category: "Artificial Intelligence",
    description:
      "An AI chatbot web application with a conversational interface and a Python-powered backend.",
    technologies: ["Python", "Flask", "JavaScript", "SQLAlchemy"],
    github: "https://github.com/Wrench522/Nova-AI-Chatbot"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#0c1020]">
      <div className="max-w-7xl mx-auto">

        <div className="mb-16">
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            What I've Built
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="text-purple-400">Projects.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-8">
            A selection of software projects demonstrating my experience
            with frontend development, backend engineering, databases
            and practical problem-solving.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group rounded-2xl bg-[#11182a] border border-white/5 overflow-hidden hover:border-purple-500/40 transition duration-300"
            >
              <div className="h-48 bg-gradient-to-br from-purple-900/50 via-[#17152d] to-blue-900/40 flex items-center justify-center relative overflow-hidden">
                <span className="text-7xl font-bold text-white/10 group-hover:text-purple-300/30 transition duration-300">
                  {project.number}
                </span>

                <div className="absolute bottom-5 left-6">
                  <span className="text-purple-300 text-sm font-medium">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-7">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-2xl font-bold group-hover:text-purple-300 transition">
                    {project.name}
                  </h3>

                  {project.featured && (
                    <span className="text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20 rounded-full px-3 py-1 whitespace-nowrap">
                      Featured
                    </span>
                  )}
                </div>

                <p className="text-gray-400 leading-7 mt-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="text-xs text-gray-300 bg-white/5 border border-white/10 rounded-lg px-3 py-2"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-white/10">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-purple-300 hover:text-white transition font-medium"
                  >
                    View on GitHub <span>↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://github.com/Wrench522"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 border border-purple-500/40 hover:bg-purple-600 px-7 py-3 rounded-xl transition"
          >
            Explore More on GitHub <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}
