import Airpad from "../main/airpod/Airpad.jsx";
import Applecard from "../main/applecard/Applcard.jsx";
import Appletv from "../main/appletv/Appletv.jsx";
import Ipad from "../main/ipad/Ipad.jsx";
import Iphone11 from "../main/iphone11/Iphone11.jsx";
import Iphone11p3 from "../main/iphone11p3/Iphone11p3.jsx";
// import Macbook from "../main/macbook/Macbook.jsx";
import Macbookpro from "../main/macbookpro/Macbookpro.jsx";
import Watch from "../main/watch/Watch.jsx";

function Main() {
  return (
    <div>

      <Iphone11p3 />
      <Iphone11 />
      <div className="cont1">
        <Watch />
        <Applecard />
      </div>
      
       <div className="cont2">
          <Appletv />
          <Airpad />
      </div>
   
       <div className="cont3">
          <Macbookpro />
          <Ipad />
      </div>
    
     
    </div>
  );
}

export default Main;