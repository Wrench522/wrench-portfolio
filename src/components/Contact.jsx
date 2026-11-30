const contactMethods = [
  {
    title: "Email",
    description: "Reach out for opportunities and collaborations.",
    value: "taikuwrench@gmail.com",
    link: "mailto:taikuwrench@gmail.com",
    symbol: "@"
  },
  {
    title: "GitHub",
    description: "Explore my code and development projects.",
    value: "github.com/Wrench522",
    link: "https://github.com/Wrench522",
    symbol: "</>"
  },
  {
    title: "LinkedIn",
    description: "Connect with me professionally.",
    value: "Visit my LinkedIn profile",
    link: "https://www.linkedin.com/in/wrenchtaiku9727/",
    symbol: "in"
  }
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#0c1020]">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <p className="text-purple-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Let's Work <span className="text-purple-400">Together.</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-8">
            I'm open to software development opportunities,
            internships, collaborations and exciting projects.
            Let's connect and build something meaningful.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {contactMethods.map((method) => (
            <a
              key={method.title}
              href={method.link}
              target={method.title === "Email" ? undefined : "_blank"}
              rel={method.title === "Email" ? undefined : "noreferrer"}
              className="p-8 rounded-2xl bg-[#11182a] border border-white/5 hover:border-purple-500/50 hover:-translate-y-1 transition duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-300 text-xl font-bold">
                {method.symbol}
              </div>

              <h3 className="text-xl font-bold mt-6">
                {method.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7 mt-3">
                {method.description}
              </p>

              <p className="text-purple-300 text-sm mt-5 break-all">
                {method.value} ↗
              </p>
            </a>
          ))}
        </div>

        <div className="mt-16 text-center p-10 rounded-3xl border border-purple-500/20 bg-gradient-to-r from-purple-900/20 to-blue-900/20">
          <h3 className="text-2xl md:text-3xl font-bold">
            Have a project or opportunity in mind?
          </h3>

          <p className="text-gray-400 mt-4">
            I'd be happy to hear from you.
          </p>

          <a
            href="mailto:taikuwrench@gmail.com"
            className="inline-block mt-7 px-8 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 font-semibold transition"
          >
            Send Me an Email →
          </a>
        </div>

      </div>
    </section>
  );
}
