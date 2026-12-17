import{Link, Outlet} from "react-router-dom";
function DepartmentDashboard() {
  return (
    <div>
      <h2 className=" bg-gray text-secondary 200 p-4 fw-bolder">This is Department Dashboard</h2>
      <nav className="flex flex-wrap align-center pl-4">
        <Link className="card p-2 mx-4 mx-2 bg-secondary" to ="">Department dashboard</Link>
        <Link className="card p-2 mx-2 text-primary" to="labor">labor Resourses</Link>
        <Link className="card p-2 mx-2 text-primary" to="capital">Capital Resourses</Link>
      </nav>

      <Outlet/>
    </div>
  )
}

export default DepartmentDashboard
