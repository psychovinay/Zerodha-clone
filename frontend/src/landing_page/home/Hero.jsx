import React from "react";

function Hero() {

  const handleSignup = () => {
    window.location.href = "/signup";
  };

  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <img className="mb-5" src="assets/homeHero.png" alt="hero-image" />
        <h1 className="mt-5">Invest in everthing</h1>
        <p>online platform to invest in stocks, derivatives and crypto</p>
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
          onClick={handleSignup}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Hero;
