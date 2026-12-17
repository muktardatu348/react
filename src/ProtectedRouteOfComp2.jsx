import { Navigate } from "react-router-dom"
function ProtectedRouteOfComp2({children}) {

    const isLoggedIn = true;

    if(!isLoggedIn){
        return < Navigate to= "/"/>
    }

    return children;
   
}

export default ProtectedRouteOfComp2
