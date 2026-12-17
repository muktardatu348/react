// // import { useState } from "react"

import { useState } from "react"

// import { useState } from "react"

// // function Exer4() {
// //     const [dep, setDep] = useState("");

// //   return (
// //     <div>
// //       <h1>Your Department: {dep}</h1>
// //       <input type="text"
// //       value={dep}
// //       placeholder="enter your department"
// //       onChange={(event)=>{setDep(event.target.value)}} />

// //       <button onClick={()=>{setDep()}}>reset</button>
// //     </div>
// //   )
// // }

// // export default Exer4



// function Exer4() {
//     const [name, setName] = useState("");

//     function handleChange(e){
//         e.preventDefault();
//         alert(name + " registerred successfully")
//     }
//   return (
//     <form onSubmit={handleChange}>
//       <h1>student Registration</h1>
//       <p>Name: {name}</p>
//       <input type="text" 
//       value={name}
//       placeholder="Enter yourname"
//       onChange={(e)=>{setName(e.target.value)}}/>
//       <button type="submit">Submit</button>
//     </form>
//   )
// }

// export default Exer4



function Exer4() {
    const [name, setName] = useState("");
    const [dep, setDep] = useState("");
    const [registered, setRegistered] = useState(false);
     
    function handler(e) {
    e.preventDefault();

    if (name === "" || dep === "") {
        alert("Please fill in all fields");
        return;
    }

    setRegistered(true);
    }
  return (
    <div>
        <form onSubmit={handler}>
        <input type="text" 
        placeholder="enter name"
        value={name}
        onChange={(e)=>{setName(e.target.value)}}
         />
        <input type="text" 
        placeholder="enter dep"
        value={dep}
        onChange={(e)=>{setDep(e.target.value)}}
        />
        <button type="submit">Register</button>
        </form>
        
                {registered && (
                <>
                <h1>Student registerred</h1>
                <h4><h1>NAME: </h1>{name}</h4>
                <h4><h1>Dep: </h1>{dep}</h4>
                </>)}
        
    </div>
  )
}

export default Exer4
