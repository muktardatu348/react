import { Link, useOutletContext } from "react-router-dom";
function Employees() {
  const {companyName} = useOutletContext()
  return (
    <div>
      <h2>Employees Page</h2>
      <p>Here you can manage company employees.</p>
      <h2>Company Name: {companyName}</h2>
      <Link to="/companyDashboard/employees/1"><span className="card p-2">Employee 1</span></Link>
      <Link to="/companyDashboard/employees/2"><span className="card p-2">Employee 2</span></Link>
      <Link to="/companyDashboard/employees/3"><span className="card p-2">Employee 3</span></Link>
    </div>
  );
}

export default Employees;