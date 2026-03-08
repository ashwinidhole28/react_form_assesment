import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Createacc from "./pages/Createacc";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Signin from "./pages/Signin";

const App = () => {

  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
  });

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/create-account"
          element={<Createacc setUserData={setUserData} />}
        />

        <Route
          path="/profile"
          element={<Profile userData={userData} />}
        />

        <Route
          path="/signin"
          element={<Signin userData={userData} />}
        />
      </Routes>
    </div>
  );
};

export default App;