import React, { useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };


  async function LoginUser(e) {
    e.preventDefault();
    fetch("http://localhost:3002/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    });

    const data = await response.json();
    if(data.LoginUser == "true") {
      window.location.href = "http://localhost:5174/";
    }
    console.log(data);
  }

  return (
    <div className="container">
      <h1 className="text-center mt-5 mb-5">SignUp Page</h1>
      <div className="row">
        <form onSubmit={LoginUser}>
          <div class="mb-3 mt-5">
            <label for="exampleInputEmail1" class="form-label">
              Email address
            </label>
            <input
              onChange={handleEmailChange}
              type="email"
              class="form-control"
              id="exampleInputEmail1"
              aria-describedby="emailHelp"
            />
            <div id="emailHelp" class="form-text">
              We'll never share your email with anyone else.
            </div>
          </div>
          <div class="mb-3 mt-4">
            <label for="exampleInputPassword1" class="form-label">
              Password
            </label>
            <input
              onChange={handlePasswordChange}
              type="password"
              class="form-control"
              id="exampleInputPassword1"
            />
          </div>
          <div class="mb-3 form-check mt-3">
            <input
              type="checkbox"
              class="form-check-input"
              id="exampleCheck1"
            />
            <label class="form-check-label" for="exampleCheck1">
              Check me out
            </label>
          </div>
          <button type="submit" class="btn btn-primary mt-3 ">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
