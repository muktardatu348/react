import { useEffect, useState } from "react";

function Localstorage() {
  const [userName, setUserName] = useState(
    localStorage.getItem("username") || "Muktar",
  );

//   useEffect(()=>{
//     localStorage.setItem("username", userName)
//   }, [userName])

  return (
    <div>
      <h1>LocalStorage practice</h1>
      <p>username: {userName}</p>
      <input
  type="text"
  placeholder="Enter username"
  value={userName}
  onChange={(e)=>setUserName(e.target.value)}
/>
<br />
<button onClick={()=>localStorage.setItem("username", userName)}>
    Save username
</button>
      <button onClick={() => {
  localStorage.removeItem("username");
  setUserName("");
}}>
  Remove username
</button>
    </div>
  );
}

export default Localstorage;
