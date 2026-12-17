 

// import { useMemo, useState } from "react"
// const num = [];
//  function UseMemo(num) {
//   const [double, setDouble] = useState(0)
//   const [theme, setTheme] = useState(false)
//   let Doubled = useMemo((number)=>{
//     return num * 2
//   }, [num]);

//   const themes = {
//     background : "dark" ? "black" : "white",
//     color : "white" ? "white" : "black"
//   }

//    return (
//      <div>
//        <input type="number" value={double} onChange={(e)=>{setDouble(parseInt(e.target.value))}} />
//        <button onClick={()=>{setTheme(themes)}}>Change Theme</button>
//        <div>{setDouble(Doubled)}</div>
//      </div>
//    )
//  }

//  export default UseMemo



// import { useMemo, useState } from "react";

// function UseMemo() {
//   const [count, setCount] = useState(0);
//   let numbers = [45, 35, 64, 54];

//   let sum = useMemo(() => {
//     return numbers.reduce((sum, num) => {
//       console.log("calculating...");
//       return sum + num;
//     }, 0)
//   }, [numbers]);

//   return (
//     <div>
//       <h1>Count: {count}</h1>
//       <h2>Total: {sum}</h2>
//       <button
//         onClick={() => {
//           setCount(count + 1);
//         }}
//       >
//         Increase
//       </button>
//     </div>
//   );
// }

// export default UseMemo;
