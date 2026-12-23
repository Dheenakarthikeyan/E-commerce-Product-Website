import React, { useEffect, useState } from "react";

import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { toast } from "react-hot-toast";

import {
  resetPassword,
  removeErrors,
  removeSuccess,
} from "../features/User/userSlice";


const ResetPassword = () => {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { token } = useParams();


  // ======================================================
  // STATE
  // ======================================================

  const [password, setPassword] = useState("");

  const [confirmpassword, setConfirmPassword] =
    useState("");


  // ======================================================
  // REDUX
  // ======================================================

  const {
    loading,
    error,
    success,
  } = useSelector(
    (state) => state.user
  );


  // ======================================================
  // SUBMIT
  // ======================================================

  const handleSubmit = (e) => {

    e.preventDefault();


    if (!token) {

      toast.error("Invalid reset link");

      return;
    }


    if (!password || !confirmpassword) {

      toast.error(
        "Please enter both passwords"
      );

      return;
    }


    if (password.length < 8) {

      toast.error(
        "Password must be at least 8 characters"
      );

      return;
    }


    if (password !== confirmpassword) {

      toast.error(
        "Passwords do not match"
      );

      return;
    }


    dispatch(
      resetPassword({
        token,
        password,
        confirmpassword,
      })
    );

  };


  // ======================================================
  // SUCCESS
  // ======================================================

  useEffect(() => {

    if (success) {

      toast.success(
        "Password reset successfully"
      );

      dispatch(removeSuccess());

      setPassword("");

      setConfirmPassword("");

      setTimeout(() => {

        navigate("/login");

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

  }, [error, dispatch]);


  // ======================================================
  // UI
  // ======================================================

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-7">

        <h1 className="text-3xl font-bold text-center text-gray-800">

          Reset Password

        </h1>


        <p className="text-center text-gray-500 mt-2">

          Enter your new password

        </p>


        <form
          onSubmit={handleSubmit}
          className="mt-7 space-y-5"
        >

          {/* NEW PASSWORD */}

          <div>

            <label className="block text-sm font-medium text-gray-700">

              New Password

            </label>


            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter new password"
              minLength={8}
              className="mt-2 w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />

          </div>


          {/* CONFIRM PASSWORD */}

          <div>

            <label className="block text-sm font-medium text-gray-700">

              Confirm Password

            </label>


            <input
              type="password"
              value={confirmpassword}
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
              placeholder="Enter confirm password"
              minLength={8}
              className="mt-2 w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />

          </div>


          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition disabled:bg-gray-400"
          >

            {loading
              ? "Resetting..."
              : "Reset Password"}

          </button>


          {/* LOGIN */}

          <p className="text-center text-sm text-gray-500">

            Remember your password?

            <Link
              to="/login"
              className="ml-1 text-indigo-600 font-semibold hover:underline"
            >

              Login

            </Link>

          </p>

        </form>

      </div>

    </div>

  );

};


export default ResetPassword;