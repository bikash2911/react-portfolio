import { useState } from "react";
import profile from "../assets/images/myimg.webp";
import { IoIosClose } from "react-icons/io";
import TypedText from "../components/TypedText";
import experiences from "../data/experiences";

import ContactForm from "../components/ContactForm";
import feedback from "../data/feedbackData";
import { Link } from "react-router";
import SEO from "../components/SEO";

const HomePage = () => {
  const [showImage, setShowImage] = useState(false);

  return (
    <>
      <SEO
        title="Bikash Rai | Frontend Developer"
        description="Bikash Rai is a Frontend Developer skilled in React, JavaScript, HTML, CSS and Tailwind CSS. Explore my portfolio and skills."
        path="/"
      />

      {/* main heading  */}

      <section className="w-full px-4 mt-16 flex justify-center items-center pt-24 md:pt-48 xl:pt-56">
        <div className=" w-screen  flex flex-wrap justify-center items-center gap-8 sm:grid grid-cols-[2fr_1fr] md:px-32 xl:px-50">
          <div className="w-full flex flex-col items-center sm:items-start">
            <h1 className="text-[2rem] font-bold sm:text-[2.6rem] md:text-[3.2rem] xl:text-[3.8rem]">
              Hi, I'm <span className="text-purple">Bikash Rai -</span>
            </h1>
            <p className="text-[1.8rem] font-semibold sm:text-[2.4rem] md:text-[3rem] xl:text-[3.6rem]">
              A Passionate and Creative
            </p>
            <p className="text-[1.6rem] font-semibold text-purple sm:text-[2.2rem] md:text-[2.8rem] xl:text-[3.4rem]">
              <TypedText />
            </p>
          </div>
          <div className="shadow-box flex justify-center">
            <img
              src={profile}
              alt="profile image"
              className="block w-[20rem] h-auto object-contain cursor-pointer"
              onClick={() => setShowImage(true)}
            />

            {/* Full Screen Image */}
            {showImage && (
              <div className=" fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50">
                <img
                  src={profile}
                  alt="Full Screen"
                  className="max-w-full max-h-full object-contain"
                />

                <button
                  onClick={() => setShowImage(false)}
                  className="absolute top-6 right-6  text-white text-6xl hover:bg-gray-700 transition-all duration-300 cursor-pointer "
                >
                  <IoIosClose />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* about  */}
      <article className="w-full px-4 mt-24 md:mt-48 xl:mt-56">
        <div className="bg-dark py-4 sm:w-[90%] md:w-[80%] xl:w-[50%]">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold">
            aboutMe
          </h1>
          <div className="mt-4 px-4">
            <p className="text-[1.4rem] font-light sm:text-[1.6rem] md:text-[1.8rem] xl:text-[2rem]">
              I'm a passionate Frontend Developer dedicated to creating
              responsive, user-friendly, and visually appealing websites. With
              expertise in HTML, CSS, JavaScript, and React, I focus on building
              seamless digital experiences. Always eager to learn and innovate,
              I strive to turn ideas into reality through clean and efficient
              code.
            </p>
            <div className="mt-12">
              <button>
                <a
                  href="/public/document/myResume.pdf"
                  download
                  target="_blank"
                  className="bg-[#2a2950] text-white p-2 rounded-lg transition duration-300 hover:bg-[#3a3366] cursor-pointer md:text-lg md:px-2.5 xl:text-2xl xl:px-3"
                >
                  Download CV
                </a>
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* experience  */}
      <section className="w-full px-4 mt-12 sm:mt-24 xl:mt-28">
        <p className="text-[0.8rem] font-extralight sm:text-[1rem] xl:text-[1.4rem]">
          What I have done so far
        </p>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold">
          Work Experience
        </h2>
        <div className="grid grid-cols-1 gap-[0.8rem] px-4 mt-4 sm:grid-cols-2 sm:gap-10 sm:mt-6 xl:grid-cols-3 xl:gap-12 xl:mt-10">
          {experiences.map((item) => (
            <div
              className="w-full flex flex-col gap-[0.6rem]  border border-gray-800 rounded-2xl p-7
              hover:border-cyan-500/50 hover:-translate-y-2
              transition-all duration-300"
              key={item.title}
            >
              <h3 className="text-[1.2rem] font-semibold underline underline-offset-2 sm:text-[1.4rem] md:text-[1.6rem] xl:text-[1.8rem]">
                {item.title}
              </h3>
              <p className="text-[1.2rem] font-extralight sm:text-[1.4rem] md:text-[1.6rem] xl:text-[1.8rem]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="w-full px-4 mt-12 sm:mt-24 xl:mt-28">
        <div className="bg-dark py-4 sm:w-[90%] md:w-[80%] xl:w-[50%]">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold">
            Let’s work Together
          </h3>
          <p className="text-[1.2rem] font-light mt-7 px-4 sm:text-[1.6rem] md:text-[1.8rem]  xl:text-[2rem]">
            Have a project in mind or looking to collaborate? I'm always open to
            discussing web development opportunities, freelance work, or
            creative ideas.
          </p>
          <ContactForm />
        </div>
      </section>

      {/* testmonials and feedback */}
      <section className="w-full px-4 mt-12 sm:mt-24 xl:mt-28">
        <div className="flex flex-col items-center">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold underline underline-offset-4">
            What Clients Say
          </h3>
          <p className="text-[1.2rem] font-medium px-8 mt-2 text-center sm:mt-4 sm:text-[1.4rem] md:text-[1.6rem] xl:text-[1.8rem]">
            Here are some kind words from the people I’ve worked with.
          </p>
        </div>

        <div className="grid grid-cols-1 pt-8 px-4 sm-pt-6 sm:mt-3 sm:grid-cols-2 md:mt-4 lg:grid-cols-3  xl:mt-6 gap-6">
          {feedback.map((item) => (
            <div
              key={item.name}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-7
              hover:border-cyan-500/50 hover:-translate-y-2
              transition-all duration-300"
            >
              {/* Stars and Quote */}
              <div className="flex items-center justify-between mb-6">
                <div className="text-yellow-400 font-bold text-2xl tracking-wider">
                  {item.rating}
                </div>

                <span className="text-5xl text-cyan-500/30 font-serif">“</span>
              </div>

              {/* Message */}
              <p className="text-gray-300 text-xl min-h-28">{item.message}</p>

              {/* Divider */}
              <div className="border-t border-gray-700 my-6"></div>

              {/* User Info */}
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full bg-cyan-500/15
                flex items-center justify-center text-cyan-400
                font-bold text-lg"
                >
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h3 className="text-white font-semibold">{item.name}</h3>

                  <p className="text-gray-400 text-sm">{item.type}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* feedback form here */}
      <div className="px-4">
        <Link
          to="/feedback"
          className="inline-flex items-center px-4 gap-2
      bg-cyan-500 hover:bg-cyan-600
      text-whites  font-semibold
       py-3 rounded-lg
      transition-all duration-300
      hover:-translate-y-1
      hover:shadow-lg hover:shadow-cyan-500/20 mt-4 sm:mt-6 xl:mt-8 sm:text-[1.2rem] md:text-[1.4rem] xl:text-[1.6rem]"
        >
          <i className="fa-regular fa-comment-dots text-[1.2rem] sm:text-[1.4rem] md:text-[1.6rem] xl:text-[2rem]" />
          &nbsp;Give Us Feedback
        </Link>
      </div>
    </>
  );
};

export default HomePage;
