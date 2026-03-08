import React from 'react'
import "../style/Createacc.css";
import { useState } from "react";   
import { useNavigate } from "react-router-dom";

const Signin = ({ userData }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = (e) => {
  e.preventDefault();

  if (email === userData.email && password === userData.password) {
    navigate("/profile");
  } else {
    alert("Invalid Email or Password");
  }
};
  return (
    <div className="container-fluid create-page d-flex justify-content-center align-items-center py-4">
      <div className="create-card">
        <h2 className="create-title">
        Signin to your<br/> PopX Account
        </h2>

        <form onSubmit={handleLogin}>
         

          <div className="form-group-box">
            <label htmlFor="email" className="top-label">
              Email address
            </label>
            <input
              type="email"
              id="email"
              className="form-control custom-input"
              placeholder="Enter email address"
              value={email}
onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group-box">
            <label htmlFor="password" className="top-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="form-control custom-input"
              placeholder="Enter Password" 
              value={password}
onChange={(e) => setPassword(e.target.value)}
            />
          </div>

         

        

        <button type="submit" className="btn login-btn w-100">
  Login
</button>
        </form>
      </div>
    </div>
  )
}

export default Signin