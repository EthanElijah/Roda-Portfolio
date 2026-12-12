function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-[#070d18]/90 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-cyan-500 text-white font-bold w-10 h-10 rounded-full flex items-center justify-center">
            AR
          </div>

          <h1 className="text-xl font-bold">
            Aprilrey <span className="text-cyan-400">Roda</span>
          </h1>
        </div>

        {/* Navigation */}
        <nav>
          <ul className="hidden md:flex gap-8 font-medium">
            <li>
              <a
                href="#home"
                className="hover:text-cyan-400 transition"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                className="hover:text-cyan-400 transition"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#skills"
                className="hover:text-cyan-400 transition"
              >
                Skills
              </a>
            </li>

            <li>
              <a
                href="#projects"
                className="hover:text-cyan-400 transition"
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className="hover:text-cyan-400 transition"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;