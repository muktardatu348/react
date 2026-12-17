import { useState } from "react"

function Exer1() {
    const [message, setMessage] = useState("hell");
    function messageChanged(){
        setMessage("Hello World")
    }
  return (
    <div>
        <h1>{message}</h1>
      <button onClick={messageChanged}>change message</button>
    </div>
  )
}

export default Exer1
