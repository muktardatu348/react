import applecard from "../../home/apple-card.jpg";
function Applcard() {
  return (
    <div>
      
        <div className="image-container cont3">
            <div className="product-text product5">
              {/* <img
                src="requirements/icons/apple-card-logo.png"
                alt="apple card"
              /> */}
              <p>Get 3% Daily Cash on purchases from Apple using Apple Card.</p>
              <div className="links-wrapper">
                <a href="#">Learn more &gt;</a>
                <a href="#">Buy &gt;</a>
              </div>
            </div>

            <img src={applecard} width={350} height={350}/>
          </div>

    </div>
  )
}

export default Applcard
