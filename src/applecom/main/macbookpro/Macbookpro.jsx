import macbookpro from "../../home/macbook-pro.jpg";
function Macbookpro() {
  return (
      <div className="image-container">
            <div className="product-text product1">
              <p>16-inch model</p>
              <h2>MacBook Pro</h2>
              <p>The best for the brightest.</p>
              <div className="links-wrapper">
                <a href="#">Learn more &gt;</a>
                <a href="#">Buy &gt;</a>
              </div>
            </div>

            <img
              src={macbookpro}
              width="100%"
              height="500px"
            />
          </div>
  )
}

export default Macbookpro
