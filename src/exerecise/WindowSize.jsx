import { useEffect, useState } from "react";

function WindowSize() {
    const [size, setSize] = useState(400);
        
    function getSettedSize() {
        setSize(window.innerWidth);
        }    

    useEffect(()=>{
        window.addEventListener("resize", getSettedSize)

        return ()=>{
            window.removeEventListener("resize", getSettedSize)
        }
    }, []);

  
  return (
    <div>
      <h1>Window size: {size}</h1>
    </div>
  )
}

export default WindowSize
