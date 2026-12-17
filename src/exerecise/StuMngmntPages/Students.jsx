 
import Button from "../Student mngmnt appn/Button";
import Layout from "../Student mngmnt appn/Layout";
function Students() {
  return (
    <div>
       
    <Layout>
      <h2>Students Page</h2>
      <p>Here we manage student information.</p>
    </Layout>
     <Button 
     text="Delete Student"
     onClick={
        ()=>{alert("Students deleted")}

     }
     />
    </div>
 
  );
}

export default Students
