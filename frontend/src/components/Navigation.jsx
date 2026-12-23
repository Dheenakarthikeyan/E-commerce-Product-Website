import React, { useState } from "react";

import {
  ShoppingBag,
  ShoppingCart,
  Search,
  User,
  Menu,
  X,
  Shield,
} from "lucide-react";

import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import { logout } from "../features/User/userSlice";

const Navigation = () => {

  const [searchQuery, setSearchQuery] = useState("");

  const [profileDropDown, setProfileDropDown] =
    useState(false);

  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const dispatch = useDispatch();

  // ======================================================
  // USER STATE
  // ======================================================

  const {
    isAuthenticated,
    user,
    loading,
  } = useSelector(
    (state) => state.user
  );

  // ======================================================
  // CART STATE
  // ======================================================

  const { cartItems } = useSelector(
    (state) => state.cart
  );

  // ======================================================
  // CART TOTAL QUANTITY
  // ======================================================

  const cartCount = cartItems.reduce(
    (total, item) =>
      total + Number(item.quantity || 0),
    0
  );

  // ======================================================
  // SEARCH
  // ======================================================

  const handleSearch = (e) => {

    e.preventDefault();

    if (searchQuery.trim()) {

      navigate(
        `/products?keyword=${encodeURIComponent(
          searchQuery.trim()
        )}`
      );

    } else {

      navigate("/products");

    }

    setSearchQuery("");
  };

  // ======================================================
  // LOGOUT
  // ======================================================

  const handleLogout = async () => {

    try {

      await dispatch(
        logout()
      ).unwrap();

      setProfileDropDown(false);

      setOpen(false);

      navigate("/login");

    } catch (error) {

      console.error(
        "Logout Error:",
        error
      );

    }
  };

  // ======================================================
  // CLOSE MOBILE MENU
  // ======================================================

  const closeMobileMenu = () => {

    setOpen(false);

  };

  return (

    <nav className="sticky top-0 w-full bg-white shadow-md z-50">

      {/* ==================================================
          NAVBAR
      ================================================== */}

      <div className="max-w-6xl mx-auto px-3 sm:px-4 h-16 flex items-center justify-between">

        {/* ==================================================
            LOGO
        ================================================== */}

        <NavLink
          to="/"
          onClick={closeMobileMenu}
          className="flex items-center gap-1.5 sm:gap-2 text-xl sm:text-2xl font-bold text-blue-600"
        >

          <ShoppingBag
            size={24}
            className="sm:w-7 sm:h-7"
          />

          <span>
            Shopping Hub
          </span>

        </NavLink>


        {/* ==================================================
            DESKTOP MENU
        ================================================== */}

        <div className="hidden md:flex items-center gap-7 lg:gap-8">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            Home
          </NavLink>


          <NavLink
            to="/products"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            Products
          </NavLink>


          <NavLink
            to="/about"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            About Us
          </NavLink>


          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `transition ${
                isActive
                  ? "text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600"
              }`
            }
          >
            Contact Us
          </NavLink>

        </div>


        {/* ==================================================
            RIGHT SIDE
        ================================================== */}

        <div className="flex items-center gap-3 sm:gap-4">


          {/* ==================================================
              DESKTOP SEARCH
          ================================================== */}

          <form
            onSubmit={handleSearch}
            className="hidden md:flex items-center border border-gray-300 rounded-full px-3 py-1"
          >

            <input
              type="text"
              placeholder="Search Product"
              className="outline-none px-2 py-1 w-40 lg:w-56 text-sm"
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(
                  e.target.value
                )
              }
            />

            <button
              type="submit"
              className="text-gray-600 hover:text-blue-600"
            >

              <Search size={18} />

            </button>

          </form>


          {/* ==================================================
              CART
          ================================================== */}

          <Link
            to="/cart"
            className="relative text-gray-700 hover:text-blue-600 transition"
          >

            <ShoppingCart size={22} />

            {/* CART BADGE */}

            {cartCount > 0 && (

              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center">

                {cartCount > 99
                  ? "99+"
                  : cartCount}

              </span>

            )}

          </Link>


          {/* ==================================================
              DESKTOP AUTH
          ================================================== */}

          {!isAuthenticated ? (

            <div className="hidden sm:flex items-center gap-3">

              {/* REGISTER */}

              <Link
                to="/register"
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >

                <User size={18} />

                Register

              </Link>


              {/* LOGIN */}

              <Link
                to="/login"
                className="text-gray-700 hover:text-blue-600 transition font-semibold"
              >

                Login

              </Link>

            </div>

          ) : (

            /* ==================================================
               AUTHENTICATED PROFILE
            ================================================== */

            <div className="relative hidden sm:block">

              {/* AVATAR */}

              <button
                type="button"
                onClick={() =>
                  setProfileDropDown(
                    !profileDropDown
                  )
                }
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-600"
              >

                <img
                  src={
                    user?.avatar?.url ||
                    "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                  }
                  alt="User Avatar"
                  className="w-full h-full object-cover"
                />

              </button>


              {/* ==================================================
                  PROFILE DROPDOWN
              ================================================== */}

              {profileDropDown && (

                <div className="absolute top-full right-0 mt-2 w-56 bg-white shadow-lg rounded-md border overflow-hidden">

                  {/* USER INFORMATION */}

                  <div className="px-4 py-3 border-b border-gray-200">

                    <p className="text-sm font-medium text-gray-800">

                      {user?.name}

                    </p>

                    <p className="text-sm text-gray-500 truncate">

                      {user?.email}

                    </p>

                  </div>


                  {/* PROFILE */}

                  <Link
                    to="/profile"
                    onClick={() =>
                      setProfileDropDown(
                        false
                      )
                    }
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >

                    My Profile

                  </Link>

                  {/* ADMIN DASHBOARD */}
                  {user?.role === "admin" && (
                    <Link
                      to="/admin/dashboard"
                      onClick={() => setProfileDropDown(false)}
                      className="flex items-center gap-2 px-4 py-2 text-blue-600 bg-blue-50/70 font-semibold hover:bg-blue-100 transition"
                    >
                      <Shield size={16} />
                      Admin Dashboard
                    </Link>
                  )}


                  {/* ORDERS */}

                  <Link
                    to="/orders"
                    onClick={() =>
                      setProfileDropDown(
                        false
                      )
                    }
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >

                    My Orders

                  </Link>


                  {/* SETTINGS */}

                  <Link
                    to="/profile"
                    onClick={() =>
                      setProfileDropDown(
                        false
                      )
                    }
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >

                    Settings

                  </Link>


                  {/* LOGOUT */}

                  <div className="border-t border-gray-100">

                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={loading}
                      className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 disabled:opacity-50"
                    >

                      {loading
                        ? "Logging out..."
                        : "Logout"}

                    </button>

                  </div>

                </div>

              )}

            </div>

          )}


          {/* ==================================================
              MOBILE MENU BUTTON
          ================================================== */}

          <button
            type="button"
            onClick={() =>
              setOpen(!open)
            }
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
            aria-label="Toggle menu"
          >

            {open ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}

          </button>

        </div>

      </div>


      {/* ==================================================
          MOBILE MENU
      ================================================== */}

      <div
        className={`md:hidden border-t border-gray-200 bg-white overflow-hidden transition-all duration-300 ${
          open
            ? "max-h-[700px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >

        <div className="px-4 py-4 space-y-4">


          {/* ==================================================
              MOBILE SEARCH
          ================================================== */}

          <form
            onSubmit={(e) => {

              handleSearch(e);

              closeMobileMenu();

            }}
            className="flex items-center border border-gray-300 rounded-lg px-3 py-2"
          >

            <Search
              size={19}
              className="text-gray-500 mr-2"
            />

            <input
              type="text"
              placeholder="Search Product"
              className="outline-none flex-1 text-sm"
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(
                  e.target.value
                )
              }
            />

            <button
              type="submit"
              className="text-blue-600 font-semibold text-sm"
            >

              Search

            </button>

          </form>


          {/* ==================================================
              MOBILE CART
          ================================================== */}

          <Link
            to="/cart"
            onClick={closeMobileMenu}
            className="flex items-center justify-between px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
          >

            <div className="flex items-center gap-3">

              <ShoppingCart
                size={21}
                className="text-blue-600"
              />

              <span>
                Cart
              </span>

            </div>

            {cartCount > 0 && (

              <span className="bg-blue-600 text-white text-xs font-bold rounded-full min-w-6 h-6 px-2 flex items-center justify-center">

                {cartCount > 99
                  ? "99+"
                  : cartCount}

              </span>

            )}

          </Link>


          {/* ==================================================
              MOBILE NAVIGATION
          ================================================== */}

          <div className="flex flex-col gap-1">

            <Link
              to="/"
              onClick={closeMobileMenu}
              className="px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              Home
            </Link>


            <Link
              to="/products"
              onClick={closeMobileMenu}
              className="px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              Products
            </Link>


            <Link
              to="/about"
              onClick={closeMobileMenu}
              className="px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              About Us
            </Link>


            <Link
              to="/contact"
              onClick={closeMobileMenu}
              className="px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100"
            >
              Contact Us
            </Link>

          </div>


          {/* ==================================================
              MOBILE AUTH
          ================================================== */}

          <div className="border-t border-gray-200 pt-3">


            {/* NOT AUTHENTICATED */}

            {!isAuthenticated && (

              <div className="flex flex-col gap-1">

                <Link
                  to="/register"
                  onClick={closeMobileMenu}
                  className="px-3 py-3 text-blue-600 font-semibold rounded-lg hover:bg-blue-50"
                >

                  Register

                </Link>


                <Link
                  to="/login"
                  onClick={closeMobileMenu}
                  className="px-3 py-3 text-blue-600 font-semibold rounded-lg hover:bg-blue-50"
                >

                  Login

                </Link>

              </div>

            )}


            {/* AUTHENTICATED */}

            {isAuthenticated && (

              <div className="flex flex-col gap-1">


                {/* USER INFORMATION */}

                <div className="flex items-center gap-3 px-3 py-3">

                  <img
                    src={
                      user?.avatar?.url ||
                      "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                    }
                    alt="User Avatar"
                    className="w-11 h-11 rounded-full object-cover border-2 border-blue-600"
                  />

                  <div className="min-w-0">

                    <p className="font-semibold text-gray-800 truncate">

                      {user?.name}

                    </p>

                    <p className="text-sm text-gray-500 truncate">

                      {user?.email}

                    </p>

                  </div>

                </div>


                {/* PROFILE */}

                <Link
                  to="/profile"
                  onClick={closeMobileMenu}
                  className="px-3 py-3 text-gray-700 rounded-lg hover:bg-gray-100"
                >

                  My Profile

                </Link>

                {/* ADMIN DASHBOARD */}
                {user?.role === "admin" && (
                  <Link
                    to="/admin/dashboard"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 px-3 py-3 text-blue-600 font-semibold bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                  >
                    <Shield size={18} />
                    Admin Dashboard
                  </Link>
                )}


                {/* ORDERS */}

                <Link
                  to="/orders"
                  onClick={closeMobileMenu}
                  className="px-3 py-3 text-gray-700 rounded-lg hover:bg-gray-100"
                >

                  My Orders

                </Link>


                {/* SETTINGS */}

                <Link
                  to="/profile"
                  onClick={closeMobileMenu}
                  className="px-3 py-3 text-gray-700 rounded-lg hover:bg-gray-100"
                >

                  Settings

                </Link>


                {/* LOGOUT */}

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loading}
                  className="w-full text-left px-3 py-3 text-red-600 font-semibold rounded-lg hover:bg-red-50 disabled:opacity-50"
                >

                  {loading
                    ? "Logging out..."
                    : "Logout"}

                </button>

              </div>

            )}

          </div>

        </div>

      </div>

    </nav>
  );
};

export default Navigation;