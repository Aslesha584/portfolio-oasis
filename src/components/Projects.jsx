function Projects() {
  const projects = [
    {
      title: "HiveMeet",
      description:
        "A full-stack AI-powered meeting platform designed to provide meeting summaries, attendance tracking, and an AI meeting assistant.",
      tech: "MERN Stack • AI",
    },
    {
      title: "Personal Portfolio",
      description:
        "A responsive personal portfolio website showcasing my skills, projects, education, and professional profile.",
      tech: "React • Vite • Tailwind CSS",
    },
    {
      title: "Hexa AI",
      description:
        "An AI-focused project concept designed to explore practical and affordable AI solutions for students.",
      tech: "AI • Web Development",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">

        <p className="text-blue-600 font-semibold mb-3">
          Projects
        </p>

        <h2 className="text-4xl font-bold text-gray-900">
          My Projects
        </h2>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="p-6 bg-white rounded-2xl border border-gray-200
                         hover:shadow-md transition"
            >
              <h3 className="text-xl font-bold text-gray-900">
                {project.title}
              </h3>

              <p className="mt-4 text-gray-600 leading-relaxed">
                {project.description}
              </p>

              <p className="mt-5 text-sm text-blue-600 font-medium">
                {project.tech}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;