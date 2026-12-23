import React from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  useNavigate,
} from "react-router-dom";

import Navigation from "../components/Navigation";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../features/Cart/CartSlice";

import {
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
} from "lucide-react";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    cartItems,
    subtotal,
    shipping,
    tax,
    total,
  } = useSelector(
    (state) => state.cart
  );

  // USER LOGIN STATE
  const {
    isAuthenticated,
  } = useSelector(
    (state) => state.user
  );

  // ==========================================
  // CHECK LOGIN BEFORE CHECKOUT
  // ==========================================

  const handleCheckout = () => {

    if (cartItems.length === 0) {
      return;
    }

    // User not logged in
    if (!isAuthenticated) {
      navigate("/login?redirect=/shipping");
      return;
    }

    // User already logged in
    navigate("/shipping");
  };

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-gray-50 py-10 px-4">

        <div className="max-w-6xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* =================================================
                CART
            ================================================= */}

            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border p-6">

              {/* HEADER */}

              <div className="flex justify-between items-center mb-6">

                <div className="flex items-center gap-2">

                  <ShoppingCart
                    size={25}
                    className="text-blue-600"
                  />

                  <h1 className="text-2xl font-bold">
                    Your Cart
                  </h1>

                </div>

                {cartItems.length > 0 && (
                  <button
                    onClick={() =>
                      dispatch(clearCart())
                    }
                    className="flex items-center gap-1 text-red-500 hover:text-red-700 font-semibold"
                  >
                    <Trash2 size={16} />
                    Clear Cart
                  </button>
                )}

              </div>

              {/* EMPTY CART */}

              {cartItems.length === 0 ? (

                <div className="text-center py-16">

                  <ShoppingCart
                    size={60}
                    className="mx-auto text-gray-300"
                  />

                  <h2 className="text-xl font-semibold text-gray-600 mt-4">
                    Your cart is empty
                  </h2>

                  <p className="text-gray-400 mt-2">
                    Add some products to your cart.
                  </p>

                </div>

              ) : (

                <div className="space-y-4">

                  {cartItems.map(
                    (item) => (

                      <div
                        key={item._id}
                        className="bg-gray-50 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center gap-4 border"
                      >

                        {/* IMAGE */}

                        <div className="w-24 h-24 bg-white rounded-lg overflow-hidden flex-shrink-0">

                          <img
                            src={
                              item.image ||
                              "/placeholder.png"
                            }
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />

                        </div>

                        {/* DETAILS */}

                        <div className="flex-1">

                          <h3 className="font-semibold text-lg text-gray-800">
                            {item.name}
                          </h3>

                          <span className="text-lg font-bold text-orange-600">
                            ₹
                            {Number(
                              item.price
                            ).toFixed(0)}
                          </span>

                          <p className="text-sm text-gray-500">
                            ₹
                            {Number(
                              item.price
                            ).toFixed(2)}
                            {" × "}
                            {item.quantity}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            Available stock:{" "}
                            {item.stock}
                          </p>

                        </div>

                        {/* QUANTITY */}

                        <div className="flex items-center gap-3">

                          <button
                            onClick={() =>
                              dispatch(
                                decreaseQuantity(
                                  item._id
                                )
                              )
                            }
                            disabled={
                              item.quantity <= 1
                            }
                            className="w-9 h-9 rounded-full border bg-white flex items-center justify-center hover:bg-gray-100 disabled:opacity-40"
                          >
                            <Minus size={16} />
                          </button>

                          <span className="font-semibold w-6 text-center">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              dispatch(
                                increaseQuantity(
                                  item._id
                                )
                              )
                            }
                            disabled={
                              item.quantity >=
                              item.stock
                            }
                            className="w-9 h-9 rounded-full border bg-white flex items-center justify-center hover:bg-gray-100 disabled:opacity-40"
                          >
                            <Plus size={16} />
                          </button>

                        </div>

                        {/* DELETE */}

                        <button
                          onClick={() =>
                            dispatch(
                              removeFromCart(
                                item._id
                              )
                            )
                          }
                          className="text-red-500 hover:text-red-700 p-2"
                        >
                          <Trash2 size={20} />
                        </button>

                      </div>
                    )
                  )}

                </div>
              )}

            </div>

            {/* =================================================
                ORDER SUMMARY
            ================================================= */}

            <div className="bg-white rounded-2xl shadow-sm border p-6 h-fit">

              <h2 className="text-xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="space-y-4">

                <div className="flex justify-between">

                  <span className="text-gray-600">
                    Subtotal
                  </span>

                  <span className="font-medium">
                    ₹{subtotal.toFixed(2)}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-600">
                    Shipping
                  </span>

                  <span>
                    ₹{shipping.toFixed(2)}
                  </span>

                </div>

                <div className="flex justify-between">

                  <span className="text-gray-600">
                    Tax 18%
                  </span>

                  <span>
                    ₹{tax.toFixed(2)}
                  </span>

                </div>

                <hr />

                <div className="flex justify-between">

                  <span className="text-xl font-bold">
                    Total
                  </span>

                  <span className="text-xl font-bold text-orange-600">
                    ₹{total.toFixed(2)}
                  </span>

                </div>

              </div>

              {/* CHECKOUT */}

              <button
                disabled={
                  cartItems.length === 0
                }
                onClick={handleCheckout}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold"
              >
                Proceed to Checkout
              </button>

            </div>

          </div>

        </div>

      </div>
    </>
  );
};

export default Cart;