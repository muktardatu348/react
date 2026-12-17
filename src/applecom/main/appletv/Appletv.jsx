import appletv from "../../home/apple-tv-background.jpg";
function Appletv() {
  return (
    <div>
      <div className="image-container">
            <div className="product-text product6">
              {/* <img src="requirements/icons/watch-series5-logo.png" alt="" /> */}
              <a href="#">Watch the trailer</a><br /><br />
              <a href="#">Learn more &gt;</a>
              <a href="#">Buy &gt;</a>
            </div>

            <img src={appletv} />
          </div>
    </div>
  )
}

export default Appletv
