import React from "react";
import "../style/Createacc.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


function CreateAccount({setUserData}) {

     const navigate = useNavigate();
     const [password, setPassword] = useState("");

    const [name, setName] = useState("");
const [email, setEmail] = useState("");
 
const handleSubmit = (e) => {
  e.preventDefault();

  setUserData({
  name,
  email,
  password
});

  navigate("/profile");
};

   
  return (
    <div className="container-fluid create-page d-flex justify-content-center align-items-center py-4">
      <div className="create-card">
        <h2 className="create-title">
          Create your <br /> PopX account
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group-box">
            <label htmlFor="fullName" className="top-label">
              Full Name<span>*</span>
            </label>
            <input
              type="text"
              id="fullName"
              className="form-control custom-input"
              placeholder="Marry Doe" value={name} onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group-box">
            <label htmlFor="phone" className="top-label">
              Phone number<span>*</span>
            </label>
            <input
              type="text"
              id="phone"
              className="form-control custom-input"
              placeholder="Marry Doe" 
            />
          </div>

          <div className="form-group-box">
            <label htmlFor="email" className="top-label">
              Email address<span>*</span>
            </label>
            <input
              type="email"
              id="email"
              className="form-control custom-input"
              placeholder="Marry Doe" value={email}
onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group-box">
            <label htmlFor="password" className="top-label">
              Password<span>*</span>
            </label>
            <input
              type="password"
              id="password"
              className="form-control custom-input"
              placeholder="Marry Doe" value={password}
onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="form-group-box">
            <label htmlFor="company" className="top-label">
              Company name
            </label>
            <input
              type="text"
              id="company"
              className="form-control custom-input"
              placeholder="Marry Doe"
            />
          </div>

          <div className="agency-box">
            <p className="agency-text">
              Are you an Agency?<span>*</span>
            </p>

            <div className="d-flex align-items-center gap-4">
              <div className="form-check">
                <input
                  className="form-check-input custom-radio"
                  type="radio"
                  name="agency"
                  id="yes"
                  defaultChecked
                />
                <label className="form-check-label" htmlFor="yes">
                  Yes
                </label>
              </div>

              <div className="form-check">
                <input
                  className="form-check-input custom-radio"
                  type="radio"
                  name="agency"
                  id="no"
                />
                <label className="form-check-label" htmlFor="no">
                  No
                </label>
              </div>
            </div>
          </div>

          <button type="submit" className="btn create-btn w-100">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateAccount;