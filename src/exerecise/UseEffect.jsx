// import { useEffect, useState } from "react"

// function UseEffect() {
//     const [count, setCount] = useState(0);

//     useEffect(()=>{
//         document.title = `count: ${count}`
//     })
//   return (
//     <div>
//       <h1>{count}</h1>
//       <button onClick={()=>{setCount(count + 1)}}>Increase</button>
//     </div>
//   )
// }

// export default UseEffect



// import { useEffect, useState } from "react"

// function UseEffect() {
//     const [name, setName] = useState("Ahmed");

//     useEffect(()=>{
//         console.log(name)
//     }, [name])
//   return (
//     <div>
//       <h1>{name}</h1>
//       <button onClick={()=>{setName("software engineer")}}>change</button>
//     </div>
//   )
// }

// export default UseEffect



import { useEffect, useState } from "react"

function UseEffect() {
    const [count, setCount] = useState(0);

    useEffect(()=>{
        const timer = setInterval(()=>{
            setCount(count + 1)
        }, 1000);

        return()=>{
            clearInterval(timer)
        }
    },[])
  return (
    <div>
      <h1>Timer: {count}</h1>
    </div>
  )
}

export default UseEffect
 