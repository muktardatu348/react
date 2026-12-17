import StudentNavigation from "./StudentNavigationPractice/StudentNavigation";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function UseNav() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<StudentNavigation />} />
          <Route path="/students/:Id" element={<StudentNavigation />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default UseNav;