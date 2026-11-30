const highlights = [
  {
    number: "01",
    title: "Software Development",
    description:
      "Building full-stack applications using React, Java, Spring Boot, Python and modern web technologies."
  },
  {
    number: "02",
    title: "Database Management",
    description:
      "Working with PostgreSQL, MySQL and SQLite to build and manage reliable data-driven applications."
  },
  {
    number: "03",
    title: "Testing & Documentation",
    description:
      "Focused on software quality, troubleshooting, documentation and delivering reliable solutions."
  },
  {
    number: "04",
    title: "IT & Networking",
    description:
      "Practical exposure to networking, ICT infrastructure, telecommunications and technical support."
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#0c1020]">
      <div className="max-w-7xl mx-auto">

        <div className="mb-16">
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            About <span className="text-purple-400">Me.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-8">
            A passionate developer focused on creating meaningful
            technology solutions and continuously improving my skills.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          <div>
            <h3 className="text-2xl font-semibold mb-6">
              My Journey
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I'm Wrench Taiku, a Full-Stack Software Developer with
              a background in Computer Science and a strong interest
              in building practical software solutions.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              My development journey has involved creating applications
              such as payment dispute management systems, hospital
              management platforms, face recognition attendance systems
              and AI-powered chatbots.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              Through my experience at Tracom Services Limited, I have
              gained exposure to software development in a fintech
              environment. My ICT attachment at KenGen also provided
              practical experience in networking, infrastructure and
              technical operations.
            </p>

            <p className="text-gray-400 leading-8">
              I enjoy learning new technologies, solving technical
              challenges and collaborating with teams to transform
              ideas into useful digital products.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <span className="px-4 py-2 rounded-full border border-purple-500/30 text-purple-300 text-sm">
                Problem Solver
              </span>

              <span className="px-4 py-2 rounded-full border border-purple-500/30 text-purple-300 text-sm">
                Continuous Learner
              </span>

              <span className="px-4 py-2 rounded-full border border-purple-500/30 text-purple-300 text-sm">
                Team Player
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {highlights.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-2xl bg-[#11182a] border border-white/5 hover:border-purple-500/40 transition duration-300"
              >
                <span className="text-purple-400 text-sm font-bold">
                  {item.number}
                </span>

                <h4 className="text-lg font-semibold mt-5 mb-3">
                  {item.title}
                </h4>

                <p className="text-gray-400 text-sm leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
