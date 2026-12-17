
import { Link, Outlet } from "react-router-dom";

function Dashboard({ onLogout }) {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Top Navigation Bar */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Company Name */}
          <h1 className="text-2xl font-bold text-indigo-700">
            Muktar Tech
          </h1>

          {/* Navigation Links */}
          <nav className="flex items-center gap-6">

            <Link
              to="employees"
              className="text-slate-600 font-medium hover:text-indigo-600 transition duration-200"
            >
              Employees
            </Link>

            <Link
              to="filter"
              className="text-slate-600 font-medium hover:text-indigo-600 transition duration-200"
            >
              Employee Filter
            </Link>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="bg-red-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-600 transition duration-200"
            >
              Logout
            </button>

          </nav>
        </div>
      </header>

      {/* Dashboard Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800">
            Dashboard
          </h2>

          <p className="text-slate-500 mt-2">
            Manage your employees and company departments.
          </p>
        </div>

        {/* Child Routes Appear Here */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <Outlet />
        </div>

      </main>
    </div>
  );
}

export default Dashboard;
