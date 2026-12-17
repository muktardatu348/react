
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

// Import all components
import Welcome from "./company management/Welcome";
import ProtectedRoute from "./company management/ProtectedRoute";
import Dashboard from "./company management/Dashboard";
import Employees from "./company management/Employees";
import EmployeeDetails from "./company management/EmployeeDetails";
import EmployeeFilter from "./company management/EmployeeFilter";
import NotFound from "./company management/NotFound";

// Import the Context Provider
import { EmployeeProvider } from "./company management/EmployeeContext";

function CmpanyManagement() {
  // Controls whether the user is logged in
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    // Makes employee data available to all child components
    <EmployeeProvider>

      {/* BrowserRouter enables routing in the application */}
      <BrowserRouter>

        {/* Routes contains all route definitions */}
        <Routes>

          {/* Home page */}
          <Route path="/" element={<Welcome />} />

          {/* Dashboard is a protected parent route */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Dashboard
                  onLogout={() => setIsLoggedIn(false)}
                />
              </ProtectedRoute>
            }
          >

            {/* Nested route: employee list */}
            <Route path="employees" element={<Employees />} />

            {/* Nested route: details of one employee */}
            <Route path="employees/:id" element={<EmployeeDetails />} />

            {/* Nested route: filter employees */}
            <Route path="filter" element={<EmployeeFilter />} />

          </Route>

          {/* Displays when no route matches the URL */}
          <Route path="*" element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </EmployeeProvider>
  );
}

export default CmpanyManagement;
