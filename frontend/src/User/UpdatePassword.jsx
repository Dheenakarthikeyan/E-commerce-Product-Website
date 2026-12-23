import React, { useEffect, useState } from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import Navigation from "../components/Navigation";

import {
  updatePassword,
  removeErrors,
  removeSuccess,
} from "../features/User/userSlice";


const UpdatePassword = () => {

  const dispatch = useDispatch();

  const navigate = useNavigate();


  // ======================================================
  // REDUX STATE
  // ======================================================

  const {
    loading,
    success,
    error,
  } = useSelector(
    (state) => state.user
  );


  // ======================================================
  // FORM STATE
  // ======================================================

  const [oldPassword, setOldPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmpassword, setConfirmPassword] =
    useState("");


  // ======================================================
  // SUCCESS
  // ======================================================

  useEffect(() => {

    if (success) {

      toast.success(
        "Password updated successfully"
      );

      dispatch(removeSuccess());

      setTimeout(() => {
        navigate("/profile");
      }, 1000);
    }

  }, [
    success,
    dispatch,
    navigate,
  ]);


  // ======================================================
  // ERROR
  // ======================================================

  useEffect(() => {

    if (error) {

      toast.error(error);

      dispatch(removeErrors());
    }

  }, [
    error,
    dispatch,
  ]);


  // ======================================================
  // SUBMIT
  // ======================================================

  const handleSubmit = (e) => {

    e.preventDefault();


    // Check confirm password
    if (
      newPassword !==
      confirmpassword
    ) {

      toast.error(
        "Confirm password must be same as new password"
      );

      return;
    }


    // Check password length
    if (newPassword.length < 6) {

      toast.error(
        "New password must be at least 6 characters"
      );

      return;
    }


    const passwordData = {
      oldPassword,
      newPassword,
      confirmpassword,
    };


    dispatch(
      updatePassword(passwordData)
    );
  };


  // ======================================================
  // UI
  // ======================================================

  return (

    <div className="min-h-screen bg-gray-50">

      <Navigation />


      <div className="px-5 py-8">

        {/* TITLE */}

        <h1 className="mb-8 text-center text-3xl font-bold text-gray-800">
          Update Password
        </h1>


        {/* CARD */}

        <div className="mx-auto w-full max-w-md rounded-xl bg-white p-7 shadow-md">

          <form onSubmit={handleSubmit}>

            {/* OLD PASSWORD */}

            <div className="mb-5">

              <label
                htmlFor="oldPassword"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Old Password
              </label>

              <input
                id="oldPassword"
                type="password"
                placeholder="Enter old password"
                value={oldPassword}
                onChange={(e) =>
                  setOldPassword(
                    e.target.value
                  )
                }
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                required
              />

            </div>


            {/* NEW PASSWORD */}

            <div className="mb-5">

              <label
                htmlFor="newPassword"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                New Password
              </label>

              <input
                id="newPassword"
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) =>
                  setNewPassword(
                    e.target.value
                  )
                }
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                required
              />

            </div>


            {/* CONFIRM PASSWORD */}

            <div className="mb-6">

              <label
                htmlFor="confirmpassword"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Confirm Password
              </label>

              <input
                id="confirmpassword"
                type="password"
                placeholder="Enter confirm password"
                value={confirmpassword}
                onChange={(e) =>
                  setConfirmPassword(
                    e.target.value
                  )
                }
                className="w-full rounded-md border border-gray-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                required
              />

            </div>


            {/* BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >

              {loading
                ? "Changing Password..."
                : "Change Password"}

            </button>


            {/* BACK */}

            <Link
              to="/profile"
              className="mt-4 block text-center text-sm text-gray-500 hover:text-indigo-600"
            >
              ← Back to Profile
            </Link>

          </form>

        </div>

      </div>

    </div>
  );
};

export default UpdatePassword;