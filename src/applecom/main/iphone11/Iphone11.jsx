import iphone11 from "../../home/iphone11-bg.jpg"
function Iphone11() {
  return (
    <div>
       <div className="image-container">
            <div className="product-text product2">
              <h2>iPhone 11</h2>
              <p>Just the right amount of everything.</p>
              <div className="links-wrapper">
                <a href="#">Learn more</a>
                <a href="#">Buy</a>
              </div>
            </div>
            <img
              src={iphone11}
              width="100%"
              height="500px"
            />
          </div>
    </div>
  )
}

export default Iphone11
