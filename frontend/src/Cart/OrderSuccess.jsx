import React from "react";

import {
  CheckCircle,
} from "lucide-react";

import {
  Link,
  useParams,
} from "react-router-dom";

const OrderSuccess = () => {
  const { id } =
    useParams();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">

      <div className="bg-white rounded-2xl shadow-md border p-10 text-center max-w-md w-full">

        <CheckCircle
          size={70}
          className="mx-auto text-green-500"
        />

        <h1 className="text-2xl font-bold mt-5">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-500 mt-3">
          Thank you for your purchase.
        </p>

        <p className="text-sm text-gray-400 mt-3">
          Your order has been successfully created.
        </p>

        <div className="bg-gray-50 rounded-lg p-4 mt-5">
          <p className="text-xs text-gray-400">
            Order ID
          </p>

          <p className="text-sm font-semibold break-all mt-1">
            {id}
          </p>
        </div>

        <div className="flex gap-3 mt-7">

          <Link
            to="/products"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-md font-semibold"
          >
            Continue Shopping
          </Link>

          <Link
            to="/orders"
            className="flex-1 border border-blue-600 text-blue-600 hover:bg-blue-50 px-5 py-3 rounded-md font-semibold"
          >
            My Orders
          </Link>

        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;