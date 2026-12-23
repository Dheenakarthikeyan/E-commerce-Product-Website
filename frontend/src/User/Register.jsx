import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { register, removeErrors, removeSuccess } from "../features/User/userSlice";

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, success } = useSelector((state) => state.user);

  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(
    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
  );

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const { name, email, password } = user;

  /* ================= HANDLE INPUT ================= */
  const registerDataChange = (e) => {
    const { name, value } = e.target;

    if (name === "avatar") {
      const file = e.target.files[0];

      if (!file) return;

      // 🔥 Store file (for backend)
      setAvatar(file);

      // 🔥 Preview image (frontend only)
      const previewURL = URL.createObjectURL(file);
      setAvatarPreview(previewURL);

    } else {
      setUser((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  /* ================= SUBMIT ================= */
  const registerSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("password", password);

    if (avatar) {
      formData.append("avatar", avatar); // 🔥 correct
    }

    // 🔍 Debug (correct way)
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    dispatch(register(formData));
  };

  /* ================= ERROR ================= */
  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(removeErrors());
    }
  }, [dispatch, error]);

  /* ================= SUCCESS ================= */
  useEffect(() => {
    if (success) {
      toast.success("Registration Successful");
      dispatch(removeSuccess());
      navigate("/login");
    }
  }, [dispatch, success, navigate]);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center">Create Account</h1>
        <p className="text-center text-gray-500 mt-2">Join us today</p>

        <form onSubmit={registerSubmit} className="mt-8 space-y-5">

          {/* NAME */}
          <div>
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={registerDataChange}
              className="w-full border rounded-lg px-4 py-3 mt-2"
              placeholder="Enter Name"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={registerDataChange}
              className="w-full border rounded-lg px-4 py-3 mt-2"
              placeholder="Enter Email"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={registerDataChange}
              className="w-full border rounded-lg px-4 py-3 mt-2"
              placeholder="Enter Password"
            />
          </div>

          {/* AVATAR */}
          <div className="flex items-center gap-4">
            <img
              src={avatarPreview}
              alt="avatar"
              className="w-16 h-16 rounded-full border object-cover"
            />
            <input
              type="file"
              name="avatar"
              accept="image/*"
              onChange={registerDataChange}
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
          >
            {loading ? "Registering..." : "Sign Up"}
          </button>

          <p className="text-center mt-4">
            Already have an account?
            <Link to="/login" className="text-indigo-600 ml-2">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;