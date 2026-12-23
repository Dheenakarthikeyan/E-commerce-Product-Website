import React, { useEffect } from "react";

import Navigation from "../components/Navigation";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useSelector } from "react-redux";


const Profile = () => {

  const {
    user,
    isAuthenticated,
  } = useSelector(
    (state) => state.user
  );

  const navigate = useNavigate();


  // ======================================================
  // AUTH CHECK
  // ======================================================

  useEffect(() => {

    if (!isAuthenticated) {

      navigate("/login");

    }

  }, [
    isAuthenticated,
    navigate,
  ]);


  // ======================================================
  // UI
  // ======================================================

  return (

    <div className="min-h-screen bg-gray-50">

      <Navigation />


      <div className="px-5 py-8">

        {/* TITLE */}

        <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">
          My Profile
        </h1>


        {/* CARD */}

        <div className="mx-auto w-full max-w-lg rounded-md border border-gray-200 bg-white p-10 shadow-sm">

          {/* PROFILE IMAGE */}

          <div className="mb-8 flex justify-center">

            <img
              src={
                user?.avatar?.url ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="Profile"
              className="h-28 w-28 rounded-full border-4 border-gray-100 object-cover shadow-md"
            />

          </div>


          {/* NAME */}

          <div className="mb-5 rounded-xl bg-gray-50 px-4 py-4">

            <p className="mb-1 text-xs font-semibold text-gray-400">
              FULL NAME
            </p>

            <p className="text-base font-bold text-gray-800">
              {user?.name}
            </p>

          </div>


          {/* EMAIL */}

          <div className="mb-7 rounded-xl bg-gray-50 px-4 py-4">

            <p className="mb-1 text-xs font-semibold text-gray-400">
              EMAIL ADDRESS
            </p>

            <p className="text-base font-bold text-gray-800">
              {user?.email}
            </p>

          </div>


          {/* BUTTONS */}

          <div className="space-y-3">
            <Link
              to="/orders"
              className="flex justify-center rounded-md bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-700 transition"
            >
              My Orders
            </Link>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                to="/profile/update"
                className="flex justify-center rounded-md bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-md hover:bg-indigo-700 transition"
              >
                Edit Profile
              </Link>

              <Link
                to="/password/update"
                className="flex justify-center rounded-md bg-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-md hover:bg-indigo-700 transition"
              >
                Change Password
              </Link>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;