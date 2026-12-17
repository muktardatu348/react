import watch from "../../home/watch-series-5.jpg";
function Watch() {
  return (
    <div>
      <div className="image-container cont3">
            <div className="product-text product6">
              {/* <img src="requirements/icons/watch-series5-logo.png" alt="abebe"  /> */}
              <a href="#">Watch the trailer</a><br /><br />
              <a href="#">Learn more &gt;</a>
              <a href="#">Buy &gt;</a>
            </div>

            <img src={watch} width={300}
            height={300}/>
          </div>
    </div>
  )
}

export default Watch
