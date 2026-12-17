
import { useSearchParams, Link } from "react-router-dom";
import { useContext } from "react";
import EmployeeContext from "./EmployeeContext";

function EmployeeFilter() {
  // Get shared employee data from Context API
  const { employees } = useContext(EmployeeContext);

  // Read and update URL query parameters
  const [searchParams, setSearchParams] = useSearchParams();

  // Get the selected department from the URL
  const department = searchParams.get("department");

  // Filter employees belonging to the selected department
  const filteredEmployees = employees.filter(
    (emp) => emp.department === department
  );

  // Reusable department button styling
  const departmentButton = (value) =>
    `px-6 py-3 rounded-xl font-semibold transition duration-200 ${
      department === value
        ? "bg-indigo-600 text-white shadow-md"
        : "bg-white text-slate-600 border border-slate-200 hover:bg-indigo-50 hover:text-indigo-600"
    }`;

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Employee Filter
        </h2>

        <p className="text-slate-500 mt-1">
          Find employees based on their departments.
        </p>
      </div>

      {/* Department Selection */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">

        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Select Department
        </h3>

        <div className="flex flex-wrap gap-3">

          <button
            onClick={() => setSearchParams({ department: "IT" })}
            className={departmentButton("IT")}
          >
            IT
          </button>

          <button
            onClick={() => setSearchParams({ department: "HR" })}
            className={departmentButton("HR")}
          >
            HR
          </button>

          <button
            onClick={() => setSearchParams({ department: "Finance" })}
            className={departmentButton("Finance")}
          >
            Finance
          </button>

          {/* Clear Filter */}
          <button
            onClick={() => setSearchParams({})}
            className="px-6 py-3 rounded-xl font-semibold bg-slate-200 text-slate-700 hover:bg-slate-300 transition duration-200"
          >
            Clear Filter
          </button>

        </div>

      </div>

      {/* Filter Results */}
      <div>

        <div className="flex items-center justify-between mb-5">

          <h3 className="text-xl font-bold text-slate-800">
            {department ? `${department} Employees` : "All Departments"}
          </h3>

          {department && (
            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">
              {filteredEmployees.length} found
            </span>
          )}

        </div>

        {/* Display Employees */}
        {department && filteredEmployees.length > 0 ? (

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {filteredEmployees.map((employee) => (

              <div
                key={employee.id}
                className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition duration-200"
              >

                <div className="flex items-center gap-4">

                  {/* Employee Initial */}
                  <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-lg">
                    {employee.name.charAt(0).toUpperCase()}
                  </div>

                  {/* Employee Information */}
                  <div>
                    <Link
                      to={`/dashboard/employees/${employee.id}`}
                      className="font-semibold text-slate-800 hover:text-indigo-600"
                    >
                      {employee.name}
                    </Link>

                    <p className="text-sm text-slate-500 mt-1">
                      {employee.department} Department
                    </p>
                  </div>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">

            <h3 className="text-lg font-semibold text-slate-700">
              {department
                ? "No Employees Found"
                : "Select a Department"}
            </h3>

            <p className="text-slate-500 mt-2">
              {department
                ? `There are currently no employees in ${department}.`
                : "Choose a department above to see its employees."}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default EmployeeFilter;
