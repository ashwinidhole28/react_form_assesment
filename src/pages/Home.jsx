import React from 'react'
import "../style/Createacc.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
     const navigate = useNavigate();

  return (
    
    <div>
       <div className="container vh-100 d-flex justify-content-center align-items-center">
      
     <div className='text-center create-card'>

        <h2 className='create-title'>
            Welcome to PopX
        </h2>
        <p>
            Lorem ipsum dolor sit amet, <br/>
            consectetur adipisicing elit. Id, aut.

        </p>
        <button className='btn create-btn w-100' onClick={() => navigate("/create-account")}>
            Create Account
        </button>
        <button className='btn login-btn w-100 mt-3' onClick={() => navigate("/Signin")}>
            Already Registered ? Login
        </button>
     </div>

    </div>
    </div>
  )
}

export default Home