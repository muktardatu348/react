import{NavLink, Outlet} from "react-router-dom";


function CompanyDashboard() {
  return (
    <div>
        <h1 className=" bg-gray 200 p-4 fw-bolder text-secondary">Company Dashboard</h1>

        <nav className="flex flex-wrap">
            <NavLink to="" className={({isActive})=>{`card p-2 mx-2 border ${isActive ? "bg-dark text-white" : "bg-dark text-white"}`}}>Company dashboard</NavLink>
            <br />
            <NavLink className="card p-2 mx-4 text-primary" to="employees">employees</NavLink>
            <NavLink className="card p-2 mx-4 text-primary" to="departmentdashboard">Departments</NavLink>
            <NavLink className="card p-2 mx-4 text-primary" to="reports">Reports</NavLink>
        </nav>

        <Outlet/>
    </div>
  )
}

export default CompanyDashboard
