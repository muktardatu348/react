function Exer5() {
    function showName(name){
        alert(name + "registerred")
    }
   return (
     <div>
       <button onClick={()=>{showName("Muktar")}}>Student 1</button>
       <button onClick={showName("Abebe")}>Student 2</button>
     </div>
   )
 }
 
 export default Exer5
 