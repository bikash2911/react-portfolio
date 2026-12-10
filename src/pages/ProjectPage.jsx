import { Link } from "react-router";
import { LuFolderCode } from "react-icons/lu";
import { FaCode, FaReact, FaArrowCircleRight } from "react-icons/fa";
import SEO from "../components/SEO";

const ProjectPage = () => {
  return (
    <>
      <SEO
        title="Projects | Bikash Rai"
        description="Explore the portfolio projects of Bikash Rai, featuring frontend development skills in React, JavaScript, HTML, CSS and Tailwind CSS."
        path="/projects"
      />

      <section className="min-h-[75vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-2xl w-full mx-auto text-center">
          {/* Icon */}
          <div className="w-20 h-20 bg-logocolor/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <LuFolderCode size={42} className="text-logocolor" />
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Projects Coming Soon
          </h1>

          <p className="text-gray-400 mt-5 leading-7 max-w-xl mx-auto">
            I'm currently working on building projects that showcase my skills
            and creativity. Stay tuned for upcoming projects!
          </p>

          {/* Skills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10">
            <div className="bg-[#292943] border border-gray-700/50 rounded-xl p-6">
              <FaCode size={32} className="text-cyan-400 mx-auto mb-3" />

              <h2 className="text-white font-semibold text-lg">
                Frontend Development
              </h2>

              <p className="text-gray-400 text-sm mt-2">
                HTML, CSS, JavaScript
              </p>
            </div>

            <div className="bg-[#292943] border border-gray-700/50 rounded-xl p-6">
              <FaReact size={32} className="text-cyan-400 mx-auto mb-3" />

              <h2 className="text-white font-semibold text-lg">
                React Development
              </h2>

              <p className="text-gray-400 text-sm mt-2">React, Tailwind CSS</p>
            </div>
          </div>

          {/* Contact Button */}
          <div className="mt-10">
            <p className="text-gray-300 mb-4">
              Have a project idea? Let's work together.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-6 py-3 rounded-lg transition duration-300"
            >
              Let's Talk
              <FaArrowCircleRight className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectPage;
