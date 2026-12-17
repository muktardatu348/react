import { useParams } from "react-router-dom";

function EmployeeDetails() {
  const { id } = useParams();

  const employees = [
    { id: "1", name: "Abebe", department: "IT" },
    { id: "2", name: "Kebede", department: "HR" },
    { id: "3", name: "Dawit", department: "Finance" }
  ];

  const employee = employees.find((emp) => emp.id === id);

  return (
  <div>
    {employee ? (
      <div>
        <h2>Employee Details</h2>
        <p>ID: {employee.id}</p>
        <p>Name: {employee.name}</p>
        <p>Department: {employee.department}</p>
      </div>
    ) : (
      <p>Employee not found</p>
    )}
  </div>
);
}

export default EmployeeDetails;