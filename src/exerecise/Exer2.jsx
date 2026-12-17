import { useState } from "react"

function Exer2() {
    const [name, setName] = useState("");
    function changeName(e){
        setName(e.target.type)
        setName(e.target.value)
    }
    
  return (
    <div>
      <h1>your name: {name}</h1>
      <input type="text" 
        onChange={changeName} 
        placeholder="enter your name" />
    </div>
  )
}

export default Exer2
