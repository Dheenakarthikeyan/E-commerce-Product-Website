import React, {
  useEffect,
  useState,
} from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import toast from "react-hot-toast";

import Navigation from "../components/Navigation";

import {
  updateProfile,
  removeErrors,
  removeSuccess,
} from "../features/User/userSlice";


const UpdateProfile = () => {

  const dispatch = useDispatch();


  const {
    user,
    loading,
    success,
    error,
  } = useSelector(
    (state) => state.user
  );


  // ======================================================
  // STATE
  // ======================================================

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [avatar, setAvatar] =
    useState("");

  const [preview, setPreview] =
    useState("");


  // ======================================================
  // LOAD USER
  // ======================================================

  useEffect(() => {

    if (user) {

      setName(
        user.name || ""
      );

      setEmail(
        user.email || ""
      );

      setPreview(
        user.avatar?.url || ""
      );

    }

  }, [user]);


  // ======================================================
  // SUCCESS
  // ======================================================

  useEffect(() => {

    if (success) {

      toast.success(
        "Profile updated successfully"
      );

      dispatch(removeSuccess());
    }

  }, [
    success,
    dispatch,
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
  // AVATAR
  // ======================================================

  const handleAvatarChange = (e) => {

    const file =
      e.target.files[0];

    if (!file) return;


    if (
      !file.type.startsWith(
        "image/"
      )
    ) {

      toast.error(
        "Please select an image"
      );

      return;
    }


    const reader =
      new FileReader();


    reader.onload = () => {

      setAvatar(
        reader.result
      );

      setPreview(
        reader.result
      );

    };


    reader.readAsDataURL(file);
  };


  // ======================================================
  // SUBMIT
  // ======================================================

  const handleSubmit = (e) => {

    e.preventDefault();


    const data = {
      name,
      email,
      avatar,
    };


    dispatch(
      updateProfile(data)
    );
  };


  // ======================================================
  // UI
  // ======================================================

  return (

    <div className="min-h-screen bg-gray-50">

      <Navigation />


      <div className="flex justify-center px-5 py-10">

        <div className="w-full max-w-md rounded-lg bg-white p-7 shadow-md">

          <h1 className="mb-6 text-center text-2xl font-bold">
            Update Profile
          </h1>


          <form
            onSubmit={handleSubmit}
          >

            {/* AVATAR */}

            <div className="mb-6 flex flex-col items-center">

              <div className="h-24 w-24 overflow-hidden rounded-full border">

                {preview ? (

                  <img
                    src={preview}
                    alt="Profile"
                    className="h-full w-full object-cover"
                  />

                ) : (

                  <div className="flex h-full w-full items-center justify-center bg-gray-200">
                    No Image
                  </div>

                )}

              </div>


              <input
                type="file"
                id="avatar"
                accept="image/*"
                onChange={
                  handleAvatarChange
                }
                className="hidden"
              />


              <label
                htmlFor="avatar"
                className="mt-3 cursor-pointer rounded-md bg-indigo-100 px-4 py-2 text-sm text-indigo-600"
              >
                Change Photo
              </label>

            </div>


            {/* NAME */}

            <div className="mb-4">

              <label className="mb-2 block text-sm font-medium">
                Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="w-full rounded-md border px-3 py-2 outline-none focus:border-indigo-500"
                required
              />

            </div>


            {/* EMAIL */}

            <div className="mb-6">

              <label className="mb-2 block text-sm font-medium">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                className="w-full rounded-md border px-3 py-2 outline-none focus:border-indigo-500"
                required
              />

            </div>


            {/* BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-indigo-600 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >

              {loading
                ? "Updating..."
                : "Update Details"}

            </button>

          </form>

        </div>

      </div>

    </div>
  );
};


export default UpdateProfile;