import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import CompanyDashboard from "./company/CompanyDashboard";
import Employees from "./company/Employees";
import Reports from "./company/Reports";
import CapitalResourse from "./company/CapitalResourse";
import DepartmentDashboard from "./company/DepartmentDashboard";
import LaborDepartment from "./company/LaborDepartment";

// import Welcome from "./company/Welcome";
function Company() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Navigate to="/companyDashboard"/>}/>
            {/* <Route path="/" element={<Welcome/>}/> */}
            <Route path="/companyDashboard" element={<CompanyDashboard/>}>
                <Route path="employees" element={<Employees/>}/>
                <Route path="reports" element={<Reports/>}/>
                <Route path="Departmentdashboard" element={<DepartmentDashboard/>}>
                    <Route path="capital" element={<CapitalResourse/>}/>
                    <Route path="labor" element={<LaborDepartment/>}/>
                </Route>
            </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Company
