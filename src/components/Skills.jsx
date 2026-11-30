const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"]
  },
  {
    title: "Backend Development",
    description: "Developing application logic and backend services.",
    skills: ["Java", "Spring Boot", "Python", "Flask", "REST APIs"]
  },
  {
    title: "Databases",
    description: "Working with relational databases and application data.",
    skills: ["PostgreSQL", "MySQL", "SQLite", "SQL"]
  },
  {
    title: "Tools & Practices",
    description: "Development tools and software engineering practices.",
    skills: ["Git", "GitHub", "Docker", "API Integration", "Software Testing", "Documentation"]
  },
  {
    title: "IT & Networking",
    description: "Practical ICT infrastructure and networking knowledge.",
    skills: ["TCP/IP", "VLANs", "DHCP", "VPN Concepts", "Cisco Networking", "Fiber Optics"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#080b14]">
      <div className="max-w-7xl mx-auto">

        <div className="mb-16">
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            My Expertise
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Technical <span className="text-purple-400">Skills.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-8">
            Technologies and tools I use to develop applications,
            manage data and solve practical technical problems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="p-7 rounded-2xl bg-[#11182a] border border-white/5 hover:border-purple-500/40 transition duration-300"
            >
              <span className="text-purple-400 text-sm font-bold">
                0{index + 1}
              </span>

              <h3 className="text-xl font-semibold mt-4 mb-3">
                {group.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7 mb-6">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-200 text-sm hover:bg-purple-500/20 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
