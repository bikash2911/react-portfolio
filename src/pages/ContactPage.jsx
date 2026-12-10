import Contact from "../components/Contact";
import SEO from "../components/SEO";

const ContactPage = () => {
  return (
    <>
      <SEO
        title="Contact | Bikash Rai"
        description="Get in touch with Bikash Rai, a Frontend Developer. Contact me for website development and frontend development projects."
        path="/contact"
        noindex={true}
      />

      <section className="w-full px-4 mt-16 pt-8 md:pt-24">
        <div className="px-4 py-4 mt-8 sm:w-[90%] md:w-[80%] xl:w-[50%] bg-gray-900">
          <div className="flex flex-col text-center gap-6 border border-gray-700/50">
            <p className="text-cyan-400 font-semibold text-sm sm:text-base">
              GET IN TOUCH
            </p>
            <div>
              <h2 className="text-white text-2xl sm:text-3xl font-semibold mb-2">
                Send Me a Message
              </h2>

              <p className="text-gray-400 text-lg sm:text-xl mb-7">
                Fill out the form below and I'll get back to you.
              </p>
            </div>
          </div>
          <Contact />
        </div>
      </section>
    </>
  );
};

export default ContactPage;
