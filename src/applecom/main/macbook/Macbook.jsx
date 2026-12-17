import macbook from "../../home/macbook-pro.jpg";
function Macbook() {
  return (
    <div>
         <div className="image-container">
            <div className="product-text product8">
              <p>16-inch model</p>
              <h2>MacBook Pro</h2>
              <p>The best for the brightest.</p>
              <div className="links-wrapper">
                <a href="#">Learn more &gt;</a>
                <a href="#">Buy &gt;</a>
              </div>
            </div>

            <img src={macbook} />
          </div>
    </div>
  )
}

export default Macbook
