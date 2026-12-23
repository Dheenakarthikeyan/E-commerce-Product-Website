import React, {
  useEffect,
  useState,
} from "react";

import {
  Link,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import { toast } from "react-hot-toast";

import {
  login,
  removeErrors,
  removeSuccess,
} from "../features/User/userSlice";

const Login = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [searchParams] =
    useSearchParams();

  const redirect =
    searchParams.get("redirect") || "/";

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const {
    loading,
    error,
    success,
    isAuthenticated,
  } = useSelector(
    (state) => state.user
  );

  // ==========================================
  // LOGIN
  // ==========================================

  const loginSubmit = (e) => {

    e.preventDefault();

    if (!email || !password) {

      toast.error(
        "Please enter email and password"
      );

      return;
    }

    dispatch(
      login({
        email,
        password,
      })
    );
  };

  // ==========================================
  // ERROR
  // ==========================================

  useEffect(() => {

    if (error) {

      toast.error(error);

      dispatch(removeErrors());
    }

  }, [error, dispatch]);

  // ==========================================
  // SUCCESS
  // ==========================================

  useEffect(() => {

    if (
      success &&
      isAuthenticated
    ) {

      toast.success(
        "Login successful"
      );

      dispatch(removeSuccess());

      // IMPORTANT
      // Return to checkout if user came
      // from checkout

      navigate(
        redirect,
        {
          replace: true,
        }
      );
    }

  }, [
    success,
    isAuthenticated,
    dispatch,
    navigate,
    redirect,
  ]);

  return (

    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">

      <div className="bg-white w-full max-w-md rounded-xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-center">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Please enter your details to sign in
        </p>

        <form
          onSubmit={loginSubmit}
          className="mt-8 space-y-5"
        >

          {/* EMAIL */}

          <div>

            <label className="text-sm font-medium">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="hello@example.com"
              className="mt-2 w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

          {/* PASSWORD */}

          <div>

            <label className="text-sm font-medium">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="********"
              className="mt-2 w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>

          {/* FORGOT */}

          <div className="text-right">

            <Link
              to="/password/forget"
              className="text-sm text-indigo-600 font-semibold hover:underline"
            >
              Forgot Password?
            </Link>

          </div>

          {/* LOGIN */}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition disabled:bg-gray-400"
          >

            {loading
              ? "Signing In..."
              : "Sign In"}

          </button>

          {/* REGISTER */}

          <p className="text-center text-sm text-gray-500">

            Don't have an account?

            <Link
              to={`/register?redirect=${encodeURIComponent(
                redirect
              )}`}
              className="text-indigo-600 font-semibold ml-1 hover:underline"
            >
              Sign Up Here
            </Link>

          </p>

        </form>

      </div>

    </div>
  );
};

export default Login;