// import { useState } from "react"
// import Child from "./Child"

// function Parent() {
//     const [count, setCount] = useState(0)

//     const user = {
//       name:"Muktar"
//     };
//   return (
//     <div>
//         <h1>Count: {count}</h1>
//       <button onClick={()=>setCount(count + 1)}>iccrease</button>
//       <Child user={user}/>
//     </div>

//   )
// }

// export default Parent



// import { useMemo, useState } from "react";
// import Child from "./Child";

// function Parent() {
//   const [count, setCount] = useState(0);

//   const user = useMemo(() => {
//     return { name: "Muktar" };
//   }, []);

//   return (
//     <div>
//       <h1>Count:{count}</h1>
//       <button onClick={() => setCount(count + 1)}>Increase</button>

//       <Child onclick={handleClick} />
//     </div>
//   );
// }

// export default Parent;



import { useCallback, useMemo, useState } from "react";
import Child from "./Child";

function Parent() {
  const [count, setCount] = useState(0);
 
const handleClick = useCallback(()=>{
    console.log("Hello");
}, [])
  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>

      <Child onclick={handleClick} />
    </div>
  );
}

export default Parent;
