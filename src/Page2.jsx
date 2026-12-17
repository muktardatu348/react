import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Pages2/Dashboard";
import Profile from "./Pages2/Profile";
import Courses from "./Pages2/Courses";
import Results from "./Pages2/Results";
 function Page2() {
   return (
     <div>
       <BrowserRouter>
        <Routes>
            <Route path="/" element={<h1>Welcome Home</h1>} />

            <Route path="/dashboard" element={<Dashboard />}>
            <Route path="profile" element={<Profile />} />
            <Route path="courses" element={<Courses />} />
            <Route path="results" element={<Results />} />
            </Route>
        </Routes>
       </BrowserRouter>
     </div>
   )
 }
 
 export default Page2
 