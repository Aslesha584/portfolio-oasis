function Skills() {
  const skills = [
    "MERN Stack",
    "Java",
    "Git & GitHub",
    "Figma",
    "Canva",
    "Problem Solving",
    "Public Speaking",
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">

        <p className="text-blue-600 font-semibold mb-3">
          Skills
        </p>

        <h2 className="text-4xl font-bold text-gray-900">
          Skills & Technologies
        </h2>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="p-5 rounded-2xl border border-gray-200
                         bg-gray-50 text-gray-800 font-semibold
                         text-center hover:border-blue-400
                         hover:shadow-md transition"
            >
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;