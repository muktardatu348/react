// //without useCallback

// import { useState } from "react"


// function UsecallBack() {
//     const [count, setCount] = useState(0);

//     const greet = ()=>{
//         console.log("Hello")
//     }


//   return (
//     <div>
//       <h1>Count: {count}</h1>
//       <button onClick={()=>{
//         setCount(count + 1)
//       }}>
//         Increase
//       </button>
//       <button onClick={greet}>
//         Greet
//       </button>
//     </div>
//   )
// }

// export default UsecallBack


import { useCallback, useState } from "react"
import UseCalbackWithmemo from "./useCalbackWithmemo";


function UsecallBack() {
    const [count, setCount] = useState(0);

    const greet = useCallback(()=>{

        console.log("Hello")
        console.log(count)
    
    });//[]->dependency meaning something changing wit in the function


  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={()=>{
        setCount(count + 1)
      }}>
        Increase
      </button>
     
        <UseCalbackWithmemo greet={greet}/>
    </div>
  )
}

export default UsecallBack
