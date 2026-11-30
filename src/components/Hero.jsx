
export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 pb-16 px-6"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">

        {/* Introduction */}
        <div className="animate-fade-in">

          <div className="inline-flex items-center gap-2 border border-purple-500/30 bg-purple-500/10 rounded-full px-4 py-2 text-purple-300 text-sm mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span>
            Available for Opportunities
          </div>

          <p className="text-gray-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            Wrench{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              Taiku.
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl text-gray-300 mt-5 font-medium">
            Building Digital Solutions That Matter.
          </h2>

          <p className="text-gray-400 leading-8 mt-6 max-w-xl">
            I'm a Full-Stack Software Developer passionate about
            building modern, scalable and user-friendly applications.
            I work across frontend development, backend systems,
            databases and software testing to turn ideas into
            practical solutions.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">

            <a
              href="#projects"
              className="bg-purple-600 hover:bg-purple-500 px-6 py-3 rounded-xl font-semibold transition"
            >
              Explore My Work →
            </a>

            <a
              href="/Wrench_Taiku_CV.pdf"
              download
              className="border border-white/20 hover:border-purple-400 px-6 py-3 rounded-xl transition"
            >
              ↓ Download CV
            </a>

          </div>

          <div className="flex items-center gap-7 mt-10 text-sm">

            <a
              href="https://github.com/Wrench522"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-white transition"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/wrenchtaiku9727/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-blue-400 transition"
            >
              LinkedIn ↗
            </a>

            <a
              href="mailto:taikuwrench@gmail.com"
              className="text-gray-400 hover:text-purple-400 transition"
            >
              Email ↗
            </a>

          </div>
        </div>

        {/* Profile Photo */}
        <div className="flex justify-center">

          <div className="relative w-72 h-72 md:w-[420px] md:h-[420px]">

            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 blur-3xl opacity-20"></div>

            <div className="relative w-full h-full rounded-full border border-purple-500/40 bg-gradient-to-br from-[#17152d] to-[#101827] flex flex-col items-center justify-center overflow-hidden shadow-2xl">

              <div className="w-52 h-52 md:w-72 md:h-72 rounded-full border-4 border-purple-400/60 overflow-hidden shadow-2xl">
                <img
                  src="/images/profile.jpeg"
                  alt="Wrench Taiku - Full-Stack Developer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <p className="text-gray-300 font-semibold mt-6 text-lg">
                Wrench Taiku
              </p>

              <p className="text-gray-500 text-sm mt-2">
                Full-Stack Developer
              </p>

            </div>

            <div className="absolute -top-4 right-5 bg-[#17152d] border border-purple-500/30 rounded-xl p-4 shadow-xl text-purple-400 font-bold">
              {"</>"}
            </div>

            <div className="absolute bottom-8 -left-7 bg-[#17152d] border border-blue-500/30 rounded-xl px-4 py-3 shadow-xl text-sm text-blue-300">
              Software Developer
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
