import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Package, Clock, CheckCircle2, Truck, AlertCircle, ArrowRight } from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Loading from "../components/Loader";
import PageTitle from "../components/PageTitle";
import { formattedDate } from "../util/formatter";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get("/api/v1/orders/me", {
          withCredentials: true,
        });
        if (data.success) {
          setOrders(data.orders || []);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
            <CheckCircle2 size={14} />
            Delivered
          </span>
        );
      case "shipped":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
            <Truck size={14} />
            Shipped
          </span>
        );
      case "processing":
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
            <Clock size={14} />
            {status || "Processing"}
          </span>
        );
    }
  };

  return (
    <>
      <PageTitle title="My Orders | Shopping Hub" />
      <Navigation />

      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Package className="text-blue-600" size={32} />
              My Orders
            </h1>
            <p className="text-gray-500 mt-1">
              Check the status of your recent orders and manage your purchases.
            </p>
          </div>

          {/* Content */}
          {loading ? (
            <div className="py-20 flex justify-center">
              <Loading />
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl text-center">
              <AlertCircle className="mx-auto mb-2 text-red-500" size={32} />
              <p className="font-semibold">{error}</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm border p-12 text-center max-w-lg mx-auto">
              <Package size={60} className="mx-auto text-gray-300 mb-4" />
              <h2 className="text-xl font-bold text-gray-800">No Orders Placed Yet</h2>
              <p className="text-gray-500 text-sm mt-2 mb-6">
                You haven't placed any orders with us yet. Start exploring our latest products!
              </p>
              <Link
                to="/products"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition"
                >
                  {/* Order Top Bar */}
                  <div className="bg-gray-50/80 px-6 py-4 border-b flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-4 sm:gap-8 text-sm">
                      <div>
                        <span className="text-gray-400 block text-xs">ORDER PLACED</span>
                        <span className="font-medium text-gray-800">
                          {formattedDate(order.createdAt)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400 block text-xs">TOTAL AMOUNT</span>
                        <span className="font-bold text-gray-900">
                          ₹{Number(order.totalPrice || 0).toFixed(2)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400 block text-xs">ORDER ID</span>
                        <span className="font-mono text-xs text-gray-600">
                          {order._id}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {getStatusBadge(order.orderStatus)}
                      <Link
                        to={`/order/${order._id}`}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800 transition"
                      >
                        View Details
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  <div className="p-6 divide-y">
                    {order.orderItems?.map((item, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center justify-between gap-4 ${
                          idx !== 0 ? "pt-4 mt-4" : ""
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={item.image || "/placeholder.png"}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-lg border bg-gray-50 flex-shrink-0"
                          />
                          <div>
                            <Link
                              to={item.product ? `/product/${item.product._id || item.product}` : "#"}
                              className="font-semibold text-gray-800 hover:text-blue-600 transition line-clamp-1"
                            >
                              {item.name}
                            </Link>
                            <p className="text-sm text-gray-500 mt-1">
                              Qty: <span className="font-medium text-gray-700">{item.quantity}</span> × ₹
                              {Number(item.price || 0).toFixed(2)}
                            </p>
                          </div>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <span className="font-semibold text-gray-900">
                            ₹{(Number(item.price || 0) * Number(item.quantity || 1)).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default MyOrders;
