import Button from "../Student mngmnt appn/Button";
import Footer from "../Student mngmnt appn/Footer"
import Header from "../Student mngmnt appn/Header"
import Layout from "../Student mngmnt appn/Layout";
function Home() {
  return (
    <div>
    <Layout>
      <h2>Welcome Home</h2>
      <p>This is the home page.</p>
    </Layout>
    <Button 
    text="Add Student"
    onClick={
        ()=>{alert("Students added")}
}
/>
    </div>
  
   
  );
}

export default Home
