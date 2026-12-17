
import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import EmployeeContext from "./EmployeeContext";

function EmployeeDetails() {
  // Get the employee ID from the URL
  const { id } = useParams();

  // Get shared employee data from Context API
  const { employees } = useContext(EmployeeContext);

  // Find the employee whose ID matches the URL ID
  const employee = employees.find(
    (emp) => emp.id === Number(id)
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Employee Profile
        </h2>
        <p className="text-slate-500 mt-1">
          View detailed employee information.
        </p>
      </div>

      {/* Display employee information if found */}
      {employee ? (

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          {/* Profile Header */}
          <div className="bg-indigo-600 px-6 py-8 text-center">

            <div className="w-24 h-24 mx-auto rounded-full bg-white text-indigo-600 flex items-center justify-center text-3xl font-bold shadow-md">
              {employee.name.charAt(0).toUpperCase()}
            </div>

            <h3 className="text-2xl font-bold text-white mt-4">
              {employee.name}
            </h3>

            <p className="text-indigo-100 mt-1">
              Employee Profile
            </p>

          </div>

          {/* Employee Information */}
          <div className="p-6 space-y-5">

            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="text-slate-500 font-medium">
                Employee ID
              </span>

              <span className="text-slate-800 font-semibold">
                {employee.id}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="text-slate-500 font-medium">
                Full Name
              </span>

              <span className="text-slate-800 font-semibold">
                {employee.name}
              </span>
            </div>

            <div className="flex items-center justify-between pb-2">
              <span className="text-slate-500 font-medium">
                Department
              </span>

              <span className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold">
                {employee.department}
              </span>
            </div>

            {/* Back Button */}
            <div className="pt-4">
              <Link
                to="/dashboard/employees"
                className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200"
              >
                ← Back to Employees
              </Link>
            </div>

          </div>

        </div>

      ) : (

        /* Employee Not Found */
        <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">

          <h3 className="text-xl font-bold text-red-700">
            Employee Not Found
          </h3>

          <p className="text-red-500 mt-2">
            The employee you're looking for does not exist.
          </p>

          <Link
            to="/dashboard/employees"
            className="inline-block mt-5 bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition"
          >
            Return to Employees
          </Link>

        </div>

      )}

    </div>
  );
}

export default EmployeeDetails;
