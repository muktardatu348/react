
import { Link } from "react-router-dom";

function Welcome() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

      {/* Welcome Card */}
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-10 text-center">

        {/* Company Logo / Icon */}
        <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl font-bold">M</span>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-slate-800 mb-3">
          Welcome to Muktar Tech
        </h1>

        <p className="text-indigo-600 font-semibold text-lg mb-4">
          Company Management System
        </p>

        <p className="text-slate-500 leading-relaxed mb-8">
          Manage employees and departments easily.
          Organize your company operations in one place.
        </p>

        {/* Login Link */}
        <Link
          to="/dashboard"
          className="inline-block w-full bg-indigo-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-indigo-700 transition duration-300 shadow-md"
        >
          Log in →
        </Link>

        <p className="text-xs text-slate-400 mt-6">
          © 2026 Muktar Tech. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Welcome;
