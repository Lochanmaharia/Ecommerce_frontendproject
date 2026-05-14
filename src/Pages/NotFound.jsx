import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-6">

      <div className="text-center">

        {/* 404 */}
        <h1 className="text-8xl md:text-9xl font-extrabold text-blue-600 animate-bounce">
          404
        </h1>

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-900 mt-6">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="text-gray-600 mt-3 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-md"
        >
          Go Back Home
        </Link>

        {/* Floating shapes */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full blur-2xl opacity-50 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-purple-200 rounded-full blur-2xl opacity-50 animate-pulse"></div>

      </div>

    </section>
  );
}