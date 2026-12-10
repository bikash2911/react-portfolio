function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-20">
      <div className="bg-dark border-t border-gray-700/50">
        <div className="max-w-6xl mx-auto px-4 py-10 sm:py-14">
          {/* Social Media Section */}
          <div className="flex flex-col items-center gap-6">
            <h2 className="text-white text-lg sm:text-xl font-semibold">
              Follow Me On
            </h2>

            <div className="flex items-center gap-5 sm:gap-7">
              <a
                href="https://www.facebook.com/bikashrai.dev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-gray-600 text-gray-300 text-xl sm:text-2xl hover:bg-blue-600 hover:border-blue-600 hover:text-white hover:-translate-y-1 transition-all duration-300"
              >
                <i className="fa-brands fa-facebook" />
              </a>

              <a
                href="https://github.com/bikash2911"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-gray-600 text-gray-300 text-xl sm:text-2xl  hover:bg-blue-600 hover:border-blue-600 hover:text-white hover:-translate-y-1 transition-all duration-300"
              >
                <i className="fa-brands fa-github" />
              </a>

              <a
                href="https://www.linkedin.com/in/bikash-rai-406ba7361/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border border-gray-600 text-gray-300 text-xl sm:text-2xl hover:bg-blue-700 hover:border-blue-700 hover:text-white hover:-translate-y-1 transition-all duration-300"
              >
                <i className="fa-brands fa-linkedin-in" />
              </a>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700/50 my-8 sm:my-10" />

          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
            <p className="text-gray-400 text-xs sm:text-sm">
              © {currentYear}{" "}
              <span className="text-white font-medium">Bikash Rai</span>. All
              Rights Reserved.
            </p>

            <p className="text-gray-500 text-xs sm:text-sm">
              Designed & Built with <span className="text-red-400">♥</span> by
              Bikash Rai
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
