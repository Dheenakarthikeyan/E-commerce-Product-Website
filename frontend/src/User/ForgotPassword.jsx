import React, { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { toast } from "react-hot-toast";

import {
  forgotPassword,
  removeErrors,
  removeSuccess,
} from "../features/User/userSlice";


const ForgotPassword = () => {

  const dispatch = useDispatch();


  // ======================================================
  // STATE
  // ======================================================

  const [email, setEmail] = useState("");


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


    if (!email) {

      toast.error(
        "Please enter your email address"
      );

      return;
    }


    dispatch(
      forgotPassword(email)
    );

  };


  // ======================================================
  // SUCCESS
  // ======================================================

  useEffect(() => {

    if (success) {

      toast.success(
        "Reset link sent to your email"
      );

      dispatch(removeSuccess());

      setEmail("");

    }

  }, [success, dispatch]);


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

          Forgot Password

        </h1>


        <p className="text-center text-gray-500 mt-2">

          Enter your email address

        </p>


        <form
          onSubmit={handleSubmit}
          className="mt-7 space-y-5"
        >

          {/* EMAIL */}

          <div>

            <label className="block text-sm font-medium text-gray-700">

              Email Address

            </label>


            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="hello@example.com"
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
              ? "Sending..."
              : "Send reset link"}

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


export default ForgotPassword;