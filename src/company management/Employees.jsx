
import { useState, useContext } from "react";
import EmployeeContext from "./EmployeeContext";
import { Link } from "react-router-dom";

function Employees() {
  // Get shared employee data from Context
  const { employees, setEmployees } = useContext(EmployeeContext);

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Add employee form states
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [salary, setSalary] = useState("");

  // Edit employee form states
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDepartment, setEditDepartment] = useState("");

  // Filter employees by name
  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Add employee to the database
  async function handleAddEmployee(e) {
    e.preventDefault();

    if (!name.trim() || !department.trim() || !email.trim() || !salary) {
      return;
    }

    const newEmployee = {
      name,
      department,
      email,
      salary: Number(salary)
    };

    try {
      const response = await fetch("http://localhost:2000/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newEmployee)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add employee");
      }

      // Update React Context after successful database insertion
      setEmployees([
        ...employees,
        {
          ...newEmployee,
          id: data.employeeId
        }
      ]);

      // Clear the form
      setName("");
      setDepartment("");
      setEmail("");
      setSalary("");

      console.log("Employee added successfully:", data);

    } catch (error) {
      console.log("Error adding employee:", error);
    }
  }

  // Delete an employee (currently Context only)
  function deleteEmployee(id) {
    setEmployees(
      employees.filter((employee) => employee.id !== id)
    );

    if (editingId === id) {
      setEditingId(null);
      setEditName("");
      setEditDepartment("");
    }
  }

  // Select an employee for editing
  function startEditing(employee) {
    setEditingId(employee.id);
    setEditName(employee.name);
    setEditDepartment(employee.department);
  }

  // Save employee changes (currently Context only)
  function saveChanges() {
    if (!editName.trim() || !editDepartment.trim()) {
      return;
    }

    setEmployees(
      employees.map((employee) =>
        employee.id === editingId
          ? {
              ...employee,
              name: editName,
              department: editDepartment
            }
          : employee
      )
    );

    setEditingId(null);
    setEditName("");
    setEditDepartment("");
  }

  // Reusable input styling
  const inputStyle =
    "w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition";

  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Employee Management
        </h2>

        <p className="text-slate-500 mt-1">
          Add, search, update, and manage your employees.
        </p>
      </div>

      {/* Add Employee Form */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">

        <h3 className="text-lg font-semibold text-slate-800 mb-5">
          Add New Employee
        </h3>

        <form onSubmit={handleAddEmployee}>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="Employee name"
              className={inputStyle}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="text"
              placeholder="Department"
              className={inputStyle}
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email"
              className={inputStyle}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Salary"
              className={inputStyle}
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              required
            />

          </div>

          <button
            type="submit"
            className="mt-5 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-sm"
          >
            + Add Employee
          </button>

        </form>

      </div>

      {/* Employee List Section */}
      <div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">

          <div>
            <h3 className="text-xl font-bold text-slate-800">
              Employee List
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              {employees.length} employees registered
            </p>
          </div>

          {/* Search Input */}
          <input
            type="text"
            placeholder="Search employee..."
            className={`${inputStyle} sm:max-w-xs`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

        </div>

        {/* Employee Records */}
        <div className="space-y-4">

          {filteredEmployees.length > 0 ? (

            filteredEmployees.map((employee) => (

              <div
                key={employee.id}
                className="border border-slate-200 rounded-xl p-5 hover:shadow-md transition duration-200 bg-white"
              >

                {/* Employee Information */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                  <div>
                    <Link
                      to={`/dashboard/employees/${employee.id}`}
                      className="text-lg font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      {employee.name}
                    </Link>

                    <p className="text-sm text-slate-500 mt-1">
                      Department: {employee.department}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      ID: {employee.id}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">

                    <button
                      onClick={() => startEditing(employee)}
                      className="bg-amber-100 text-amber-700 px-4 py-2 rounded-lg font-medium hover:bg-amber-200 transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteEmployee(employee.id)}
                      className="bg-red-100 text-red-600 px-4 py-2 rounded-lg font-medium hover:bg-red-200 transition"
                    >
                      Delete
                    </button>

                  </div>

                </div>

                {/* Edit Employee Form */}
                {editingId === employee.id && (

                  <div className="mt-6 p-5 bg-indigo-50 border border-indigo-100 rounded-xl">

                    <h4 className="font-semibold text-slate-800 mb-4">
                      Edit Employee
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        placeholder="Employee name"
                        className={inputStyle}
                      />

                      <input
                        type="text"
                        value={editDepartment}
                        onChange={(e) => setEditDepartment(e.target.value)}
                        placeholder="Department"
                        className={inputStyle}
                      />

                    </div>

                    <div className="flex gap-3 mt-5">

                      <button
                        onClick={saveChanges}
                        className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
                      >
                        Save Changes
                      </button>

                      <button
                        onClick={() => setEditingId(null)}
                        className="bg-slate-200 text-slate-700 px-5 py-2 rounded-lg font-semibold hover:bg-slate-300 transition"
                      >
                        Cancel
                      </button>

                    </div>

                  </div>

                )}

              </div>

            ))

          ) : (

            <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-300">
              <p className="text-slate-500">
                No employees found.
              </p>
            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Employees;
