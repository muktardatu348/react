import { useLocation } from "react-router-dom"
function Reports() {
    const loction = useLocation()
  return (
    <div>
      <h1>Wanted Reports of the url?</h1>
      <p>pathname: {loction.pathname}</p>
      <p>hash: {loction.hash}</p>
      <p>search: {loction.search}</p>
    </div>
  )
}

export default Reports
