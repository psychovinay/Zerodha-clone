import React from "react";

function OpenAccounts() {

  const handleSignup = () => {
    window.location.href = "/signup";
  };


  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">Open a Zerodha Account</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ut culpa
          possimus maiores ipsam saepe voluptates!
        </p>
        <button
        onClick={handleSignup}
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default OpenAccounts;
