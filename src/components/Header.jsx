import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { navMenu } from "../contants/routes";
import Footer from "./Footer";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header>
      <div
        onClick={closeMenu}
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300 z-30 sm:hidden ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      ></div>

      <nav className="fixed top-0 left-0 w-full bg-dark z-50 px-8 sm:px-4 xl:px-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-logocolor text-[1.4rem] sm:text-[1.7rem] md:text-[2rem] xl:text-[2.4rem]">
            myPortfolio
          </div>

          <ul className="hidden sm:flex text-[1.7rem] sm:gap-8 md:gap-12 xl:gap-20 xl:text-[2rem]">
            {navMenu.map((menu, index) => {
              const active = location.pathname == menu.route;
              return (
                <li key={index} className={active ? "text-logocolor" : ""}>
                  <Link
                    to={menu.route}
                    className={`relative before:absolute before:-bottom-1 before:left-0 before:h-0.5  before:${active ? "w-full" : "w-0"}  before:bg-logocolor before:transition-all hover:before:w-full`}
                  >
                    {menu.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="sm:hidden text-[2rem] relative w-8 h-8 cursor-pointer"
          >
            <i
              className={`fa-solid fa-bars absolute inset-0 transition-opacity ${
                isMenuOpen ? "opacity-0" : "opacity-100"
              }`}
            ></i>

            <i
              className={`fa-solid fa-xmark absolute inset-0 transition-opacity ${
                isMenuOpen ? "opacity-100" : "opacity-0"
              }`}
            ></i>
          </button>
        </div>
      </nav>

      <div
        className={`fixed top-0 right-0 h-full w-64 bg-dark transition-all duration-500 ease-linear z-40 sm:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col gap-6 pl-4 pt-4 text-[1.7rem] mt-20">
          {navMenu.map((menu, index) => {
            const active = location.pathname == menu.route;
            return (
              <li key={index} className={active ? "text-logocolor" : ""}>
                <Link
                  to={menu.route}
                  onClick={closeMenu}
                  className={`relative before:absolute before:-bottom-1 before:left-0 before:h-0.5  before:${active ? "w-full" : "w-0"}  before:bg-logocolor before:transition-all hover:before:w-full`}
                >
                  {menu.label}
                </Link>
              </li>
            );
          })}
          <Footer />
        </ul>
      </div>
    </header>
  );
};

export default Header;
