function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 pt-20 bg-white"
    >
      <div className="max-w-4xl mx-auto text-center">

        <p className="text-blue-600 font-semibold text-lg mb-5">
          Computer & Communication Engineering Student
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
          Hi, I'm Aslesha.
        </h1>

        <h2 className="mt-3 text-3xl md:text-5xl font-bold text-blue-600">
          Java & MERN Stack Developer
        </h2>

        <p className="mt-7 text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
          I enjoy building practical web applications, solving problems,
          and exploring AI technologies to turn ideas into useful projects.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="bg-blue-600 text-white px-7 py-3.5 rounded-xl
                       font-semibold hover:bg-blue-700 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="border border-gray-300 text-gray-700 px-7 py-3.5
                       rounded-xl font-semibold hover:bg-gray-50 transition"
          >
            Let's Connect
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;