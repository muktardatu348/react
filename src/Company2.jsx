import Welcome from "./COMPANY2/Welcome";
import CompanyDashboard from "./COMPANY2/CompanyDashboard";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRouteOfComp2 from "./ProtectedRouteOfComp2";
import Employees from "./COMPANY2/Employees";
import EmployeeDetails from "./COMPANY2/EmployeeDetails";
import EmployeeFilter from "./COMPANY2/EmployeeFilter";
import NotFound from "./COMPANY2/NotFound";
function Company2() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="*" element={<NotFound />}/>
          <Route path="/" element={<Welcome />} />
          <Route
            path="/companyDashboard"
            element={
              <ProtectedRouteOfComp2>
                <CompanyDashboard />
              </ProtectedRouteOfComp2>
            }
          >
         
            <Route path="employees" element={<Employees />} />
            <Route path="employees/:id" element={<EmployeeDetails />} />
            <Route path="filter" element={<EmployeeFilter />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default Company2;
