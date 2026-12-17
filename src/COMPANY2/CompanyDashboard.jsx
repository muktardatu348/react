import { Link, Outlet } from "react-router-dom";

function CompanyDashboard() {

  return (
    <div>
      <h1>Company Dashboard</h1>

      <nav>
        <Link to="/">Comapny Dashboard</Link>{" | "}
        <Link to="employees">Employees</Link>{" | "}
        <Link to="filter">Employee Filter</Link>
      </nav>

      <hr />

      <Outlet context={{companyName: "Amazon", filtered:"filtered"}} />
    </div>
  );
}

export default CompanyDashboard;