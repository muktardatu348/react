import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Students from "./pages/Students"
import StudentDetails from "./pages/StudentDetails"
function Pages() {
  return (
    <div>
      <BrowserRouter>
        <nav className="m-4">
            <Link className="p-2" to="/">Home</Link>
            <Link className="p-2" to="/about">About</Link>
            <Link className="p-2" to="/students">Students</Link>
        </nav>
        <Routes>
            <Route path="/students/:id" element={<StudentDetails />} />
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/students" element={<Students/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default Pages
