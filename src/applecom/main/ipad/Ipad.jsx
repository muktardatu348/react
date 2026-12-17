import ipad from "../../home/new-ipad.jpg";
function Ipad() {
  return (
    <div>
      <div className="image-container">
            <div className="product-text product9">
              <h2>iPad</h2>
              <p>Like a computer. Unlike any computer.</p>
              <div className="links-wrapper">
                <a href="#">Learn more &gt;</a>
                <a href="#">Buy &gt;</a>
              </div>
            </div>

            <img src={ipad} />
          </div>
    </div>
  )
}

export default Ipad
