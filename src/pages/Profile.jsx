import React from "react";
import "../style/Profile.css";
import "../style/Createacc.css";
import { FaCamera } from "react-icons/fa";

const Profile = ({userData}) => {
  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-sm-10 col-md-8 col-lg-6">

          <div className="profile-box p-3">
            <h4 className="mb-4 create-title">Account Settings</h4>

            <div className="row align-items-center mb-3">
              <div className="col-4 col-sm-3">
                <div className="profile-img-box">
                  <img
                    src="https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg"
                    alt="profile"
                    className="profile-img"
                  />
                  <span className="camera-icon">
                    <FaCamera />
                  </span>
                </div>
              </div>

              <div className="col-8 col-sm-9">
                <h5 className="mb-1">{userData.name}</h5>
                <p className="mb-0 text-muted">{userData.email}</p>
              </div>
            </div>

            <div className="row">
              <div className="col-12">
                <p className="text-muted">
                  Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed
                  Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna
                  Aliquyam Erat.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;