
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

      <div className="bg-white max-w-lg w-full p-10 rounded-2xl shadow-lg text-center">

        {/* Error Code */}
        <h1 className="text-8xl font-extrabold text-indigo-600 mb-4">
          404
        </h1>

        {/* Error Message */}
        <h2 className="text-2xl font-bold text-slate-800 mb-3">
          Page Not Found
        </h2>

        <p className="text-slate-500 mb-8 leading-relaxed">
          Sorry! The page you are looking for does not exist
          or may have been moved.
        </p>

        {/* Return Button */}
        <Link
          to="/"
          className="inline-block bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition duration-300 shadow-md"
        >
          Back to Home
        </Link>

        <p className="text-xs text-slate-400 mt-8">
          Muktar Tech · Company Management System
        </p>

      </div>

    </div>
  );
}

export default NotFound;
