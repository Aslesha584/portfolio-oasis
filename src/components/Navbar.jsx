function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        <a
          href="#home"
          className="text-2xl font-bold text-gray-900"
        >
          Aslesha
        </a>

        <div className="hidden md:flex items-center gap-8 text-gray-600">
          <a href="#about" className="hover:text-blue-600 transition">
            About
          </a>

          <a href="#skills" className="hover:text-blue-600 transition">
            Skills
          </a>

          <a href="#projects" className="hover:text-blue-600 transition">
            Projects
          </a>

          <a href="#education" className="hover:text-blue-600 transition">
            Education
          </a>

          <a href="#contact" className="hover:text-blue-600 transition">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition"
        >
          Let's Connect
        </a>

      </div>
    </nav>
  );
}

export default Navbar;