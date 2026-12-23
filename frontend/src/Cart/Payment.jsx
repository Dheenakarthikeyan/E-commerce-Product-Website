import React, {
  useState,
} from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  useNavigate,
} from "react-router-dom";

import axios from "axios";

import Navigation from "../components/Navigation";

import CheckoutStepper from "../Cart/CheckOut";

import {
  clearCartAfterOrder,
} from "../features/Cart/CartSlice";

const Payment = () => {
  const navigate =
    useNavigate();

  const dispatch =
    useDispatch();

  const [loading, setLoading] =
    useState(false);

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
  // CREATE ORDER
  // =====================================================

  const handlePayment = async () => {
    try {
      if (!cartItems.length) {
        alert(
          "Your cart is empty"
        );

        navigate("/cart");

        return;
      }

      if (
        !shippingInfo.address ||
        !shippingInfo.country ||
        !shippingInfo.state ||
        !shippingInfo.city ||
        !shippingInfo.pinCode ||
        !shippingInfo.phoneNo
      ) {
        alert(
          "Shipping information is missing"
        );

        navigate("/shipping");

        return;
      }

      setLoading(true);

      // =================================================
      // ORDER ITEMS
      // =================================================

      const orderItems =
        cartItems.map(
          (item) => ({
            name: item.name,

            price: Number(
              item.price
            ),

            quantity: Number(
              item.quantity
            ),

            image:
              item.image ||
              "/placeholder.png",

            product:
              item._id,
          })
        );

      // =================================================
      // ORDER DATA
      // =================================================

      const orderData = {
        shippingAddress: {
          address:
            shippingInfo.address,

          city:
            shippingInfo.city,

          state:
            shippingInfo.state,

          country:
            shippingInfo.country,

          pinCode:
            shippingInfo.pinCode,

          phoneNo:
            shippingInfo.phoneNo,
        },

        orderItems,

        itemPrice:
          Number(subtotal),

        taxPrice:
          Number(tax),

        shippingPrice:
          Number(shipping),

        totalPrice:
          Number(total),

        paymentInfo: {
          id: "COD",
          status: "paid",
        },
      };

      console.log(
        "ORDER DATA:",
        orderData
      );

      // =================================================
      // CREATE ORDER
      // =================================================

      const response =
        await axios.post(
          "/api/v1/order/new/order",
          orderData,
          {
            withCredentials: true,
          }
        );

      console.log(
        "ORDER RESPONSE:",
        response.data
      );

      if (
        response.data.success
      ) {
        const order =
          response.data.order;

        // Clear cart after successful DB order
        dispatch(
          clearCartAfterOrder()
        );

        navigate(
          `/order/success/${order._id}`
        );
      }
    } catch (error) {
      console.error(
        "ORDER ERROR:",
        error
      );

      if (
        error.response?.status ===
        401
      ) {
        alert(
          "Please login before placing an order"
        );

        navigate("/login");

        return;
      }

      alert(
        error.response?.data
          ?.message ||
          "Order creation failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navigation />

      <div className="min-h-screen bg-gray-50 py-10 px-4">

        <div className="max-w-5xl mx-auto bg-white rounded-xl border shadow-sm p-6 md:p-8">

          <CheckoutStepper
            currentStep={3}
          />

          <h1 className="text-2xl font-bold mb-8">
            Payment
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* PAYMENT */}

            <div className="border rounded-xl p-6">

              <h2 className="text-lg font-bold border-b pb-4">
                Payment Method
              </h2>

              <div className="mt-6 border rounded-lg p-4 bg-gray-50">

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                    ₹
                  </div>

                  <div>
                    <p className="font-semibold">
                      Cash on Delivery
                    </p>

                    <p className="text-sm text-gray-500">
                      Temporary payment method
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={
                  handlePayment
                }
                disabled={loading}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-md font-semibold"
              >
                {loading
                  ? "Creating Order..."
                  : `Place Order - ₹${total.toFixed(
                      2
                    )}`}
              </button>
            </div>

            {/* SUMMARY */}

            <div className="border rounded-xl p-6 h-fit">

              <h2 className="text-lg font-bold border-b pb-4">
                Order Summary
              </h2>

              <div className="space-y-4 mt-6">

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Items
                  </span>

                  <span>
                    {
                      cartItems.length
                    }
                  </span>
                </div>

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

                  <span className="text-green-600">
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
                    Tax
                  </span>

                  <span>
                    ₹
                    {tax.toFixed(
                      2
                    )}
                  </span>
                </div>

                <hr />

                <div className="flex justify-between text-lg">
                  <span className="font-bold">
                    Total
                  </span>

                  <span className="font-bold text-orange-600">
                    ₹
                    {total.toFixed(
                      2
                    )}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Payment;