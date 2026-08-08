function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">

        <p className="text-blue-600 font-semibold mb-3">
          Contact
        </p>

        <h2 className="text-4xl font-bold text-gray-900">
          Let's Connect
        </h2>

        <p className="mt-5 text-lg text-gray-600">
          I'm open to learning opportunities, internships, and
          interesting software projects.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="https://github.com/Aslesha584"
            target="_blank"
            rel="noreferrer"
            className="bg-gray-900 text-white px-6 py-3 rounded-xl hover:bg-gray-800 transition"
          >
            GitHub
          </a>

          <a
            href="mailto:your-email@example.com"
            className="border border-gray-300 px-6 py-3 rounded-xl text-gray-700 hover:bg-white transition"
          >
            Email
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;