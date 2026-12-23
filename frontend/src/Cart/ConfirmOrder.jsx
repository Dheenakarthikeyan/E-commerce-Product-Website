import React from "react";

import {
  useSelector,
} from "react-redux";

import {
  useNavigate,
} from "react-router-dom";

import Navigation from "../components/Navigation";

import CheckoutStepper from "../Cart/CheckOut";

const ConfirmOrder = () => {
  const navigate =
    useNavigate();

  const {
    cartItems,
    shippingInfo,
    subtotal,
    shipping,
    tax,
    total,
  } = useSelector(
    (state) => state.cart
  );

  // =====================================================
  // PROTECT EMPTY CART
  // =====================================================

  if (!cartItems.length) {
    return (
      <>
        <Navigation />

        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold">
              Your cart is empty
            </h1>

            <button
              onClick={() =>
                navigate("/products")
              }
              className="mt-5 bg-blue-600 text-white px-6 py-3 rounded-md"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-6xl mx-auto">

          <CheckoutStepper
            currentStep={2}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* LEFT */}

            <div className="lg:col-span-2 bg-white rounded-xl border shadow-sm p-6">

              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">
                  Confirm Order
                </h1>

                <button
                  onClick={() =>
                    navigate(
                      "/shipping"
                    )
                  }
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Edit
                </button>
              </div>

              {/* SHIPPING */}

              <div className="mt-8">
                <h2 className="text-lg font-bold border-b pb-4">
                  Shipping Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">

                  <div>
                    <p className="text-sm text-gray-400">
                      Country
                    </p>

                    <p className="font-medium">
                      {
                        shippingInfo.country
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">
                      State
                    </p>

                    <p className="font-medium">
                      {
                        shippingInfo.state
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">
                      City
                    </p>

                    <p className="font-medium">
                      {
                        shippingInfo.city
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">
                      Pincode
                    </p>

                    <p className="font-medium">
                      {
                        shippingInfo.pinCode
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-400">
                      Phone
                    </p>

                    <p className="font-medium">
                      {
                        shippingInfo.phoneNo
                      }
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-400">
                      Address
                    </p>

                    <p className="font-medium">
                      {
                        shippingInfo.address
                      }
                    </p>
                  </div>
                </div>
              </div>

              {/* CART ITEMS */}

              <div className="mt-10">
                <h2 className="text-lg font-bold border-b pb-4">
                  Your Cart Items
                </h2>

                <div className="space-y-5 mt-5">

                  {cartItems.map(
                    (item) => (
                      <div
                        key={
                          item._id
                        }
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-4">

                          <div className="relative">
                            <img
                              src={
                                item.image ||
                                "/placeholder.png"
                              }
                              alt={
                                item.name
                              }
                              className="w-16 h-16 object-cover rounded-md border"
                            />

                            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                              {
                                item.quantity
                              }
                            </span>
                          </div>

                          <div>
                            <h3 className="font-semibold">
                              {
                                item.name
                              }
                            </h3>

                            <p className="text-sm text-gray-500">
                              ₹
                              {Number(
                                item.price
                              ).toFixed(
                                2
                              )}{" "}
                              each
                            </p>
                          </div>
                        </div>

                        <p className="font-semibold">
                          ₹
                          {(
                            Number(
                              item.price
                            ) *
                            Number(
                              item.quantity
                            )
                          ).toFixed(2)}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT */}

            <div className="bg-white rounded-xl border shadow-sm p-6 h-fit">

              <h2 className="text-xl font-bold border-b pb-4">
                Order Summary
              </h2>

              <div className="space-y-5 mt-6">

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Subtotal
                  </span>

                  <span>
                    ₹
                    {subtotal.toFixed(
                      2
                    )}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Shipping
                  </span>

                  <span className="text-green-600 font-semibold">
                    {shipping ===
                    0
                      ? "Free"
                      : `₹${shipping.toFixed(
                          2
                        )}`}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Tax 18%
                  </span>

                  <span>
                    ₹
                    {tax.toFixed(
                      2
                    )}
                  </span>
                </div>

                <hr />

                <div className="flex justify-between">
                  <span className="font-bold text-lg">
                    Total
                  </span>

                  <span className="font-bold text-lg text-orange-600">
                    ₹
                    {total.toFixed(
                      2
                    )}
                  </span>
                </div>
              </div>

              <button
                onClick={() =>
                  navigate(
                    "/process/payment"
                  )
                }
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-semibold"
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmOrder;