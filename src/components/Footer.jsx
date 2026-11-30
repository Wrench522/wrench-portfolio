const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" }
];

export default function Footer() {
  return (
    <footer className="bg-[#080b14] border-t border-white/10 px-6 py-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between gap-10">

          <div>
            <a href="#home" className="text-2xl font-bold">
              Wrench<span className="text-purple-400">.</span>
            </a>

            <p className="text-gray-400 text-sm mt-4 max-w-sm leading-7">
              Full-Stack Software Developer passionate about
              building useful digital solutions through technology.
            </p>

            <div className="flex gap-5 mt-6 text-sm">
              <a
                href="https://github.com/Wrench522"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-purple-400 transition"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/wrenchtaiku9727/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-purple-400 transition"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-5">Quick Links</h3>

            <div className="grid grid-cols-2 gap-x-10 gap-y-4 text-sm text-gray-400">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="hover:text-purple-400 transition"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 mt-10 pt-7 flex flex-col sm:flex-row justify-between gap-3 text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} Wrench Taiku. All rights reserved.
          </p>

          <a href="#home" className="hover:text-purple-400 transition">
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  );
}
