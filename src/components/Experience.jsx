const experiences = [
  {
    period: "May 2026 – November 2026",
    organization: "Tracom Services Limited",
    role: "Software Development Intern",
    description:
      "Gained practical exposure to software development in a fintech environment, working with modern application development technologies and software engineering practices.",
    tags: ["React", "Spring Boot", "Software Development", "Fintech"]
  },
  {
    period: "September 2023 – December 2023",
    organization: "KenGen",
    role: "ICT Department Attachment",
    description:
      "Gained practical ICT experience involving network infrastructure, network audits, Cisco IP phones, database backup observation, troubleshooting and technical operations.",
    tags: ["Networking", "Cisco", "ICT Support", "Database Operations"]
  },
  {
    period: "2-Week Training",
    organization: "Safaricom Connect",
    role: "Telecommunications Training",
    description:
      "Completed practical training covering telecommunications, optical fibre, transmission technologies, customer handling, safety and fibre-related practical skills.",
    tags: ["Optical Fibre", "Telecommunications", "5G", "Transmission"]
  }
];

const education = [
  {
    period: "2023 – 2026",
    institution: "Thika Technical Institute",
    qualification: "Diploma in Computer Science"
  },
  {
    period: "January – March 2023",
    institution: "Jomo Kenyatta University of Agriculture and Technology",
    qualification: "Certificate in Computer Applications"
  },
  {
    period: "2019 – 2022",
    institution: "Muhoho High School",
    qualification: "Secondary Education"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-[#080b14]">
      <div className="max-w-7xl mx-auto">

        <div className="mb-16">
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            My Background
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Experience & <span className="text-purple-400">Education.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-8">
            My professional experience, technical training and academic
            journey in technology and software development.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          <div>
            <h3 className="text-2xl font-semibold mb-8">
              Professional Experience
            </h3>

            <div className="space-y-7 border-l border-purple-500/30 ml-2 pl-7">
              {experiences.map((item) => (
                <article key={item.organization} className="relative">
                  <span className="absolute -left-[35px] top-1 w-4 h-4 rounded-full bg-purple-500 border-4 border-[#080b14]" />

                  <p className="text-purple-300 text-sm font-medium">
                    {item.period}
                  </p>

                  <h4 className="text-xl font-bold mt-2">
                    {item.role}
                  </h4>

                  <p className="text-gray-300 mt-1">
                    {item.organization}
                  </p>

                  <p className="text-gray-400 text-sm leading-7 mt-4">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-2 rounded-lg bg-purple-500/10 text-purple-200 border border-purple-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-8">
              Education
            </h3>

            <div className="space-y-6">
              {education.map((item, index) => (
                <article
                  key={item.institution}
                  className="p-6 rounded-2xl bg-[#11182a] border border-white/5 hover:border-purple-500/40 transition"
                >
                  <p className="text-purple-300 text-sm font-medium">
                    {item.period}
                  </p>

                  <h4 className="text-lg font-bold mt-3">
                    {item.qualification}
                  </h4>

                  <p className="text-gray-400 mt-2 text-sm leading-6">
                    {item.institution}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 p-6 rounded-2xl border border-blue-500/20 bg-blue-500/5">
              <p className="text-blue-300 font-semibold">
                Continuous Learning
              </p>

              <p className="text-gray-400 text-sm leading-7 mt-2">
                Continuously developing my skills through practical
                projects, technical exploration and hands-on learning.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
