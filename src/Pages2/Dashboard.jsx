import {Link, Outlet} from "react-router-dom"
function Dashboard() {
   return (
     <div>
       <h1>Student dashboard</h1>
       <nav>
            <Link to="profile">Profile</Link>
            <Link to="courses">Courses</Link>
            <Link to="results">Results</Link>
       </nav>

       <hr />

       <Outlet/>
     </div>
   )
 }
 
 export default Dashboard
 