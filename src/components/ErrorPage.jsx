import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl sm:text-9xl font-bold text-cyan-400">404</h1>

      <h2 className="text-2xl sm:text-3xl font-semibold text-white mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-3">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-7 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-lg font-medium transition duration-300"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;
