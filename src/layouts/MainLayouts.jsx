import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

const MainLayouts = () => {
  return (
    <main>
      <Header />
      <section className="w-full px-4 mt-24">
        <Outlet />
      </section>
      <Footer />
    </main>
  );
};

export default MainLayouts;
