import React from "react";

function Leftimage({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-3 ">
          <img src={imageURL} alt="" />
        </div>
        <div className="col-3"></div>
        <div className="col-6 p-4 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={tryDemo}>Try demo</a>
            <a href={learnMore} style={{marginLeft:"50px"}}>Learn more</a>
          </div>
          <div className="mt-3">
            <a href={googlePlay}>
              <img src="assets/googlePlayBadge.svg" alt="" />
            </a>
            <a href={appStore}>
              <img src="assets/appstoreBadge.svg" alt="" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Leftimage;
