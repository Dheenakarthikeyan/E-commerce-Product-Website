import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import {
  Package,
  MapPin,
  CreditCard,
  Calendar,
  CheckCircle2,
  Clock,
  Truck,
  ArrowLeft,
  AlertCircle,
  Phone,
} from "lucide-react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import Loading from "../components/Loader";
import PageTitle from "../components/PageTitle";
import { formattedDate } from "../util/formatter";

const OrderDetails = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/v1/order/${id}`, {
          withCredentials: true,
        });
        if (data.success) {
          setOrder(data.order);
        }
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load order details");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchOrderDetails();
    }
  }, [id]);

  const getStatusIndex = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return 2;
      case "shipped":
        return 1;
      case "processing":
      default:
        return 0;
    }
  };

  const steps = [
    { label: "Processing", icon: Clock },
    { label: "Shipped", icon: Truck },
    { label: "Delivered", icon: CheckCircle2 },
  ];

  const currentStep = getStatusIndex(order?.orderStatus);

  return (
    <>
      <PageTitle title={`Order #${id?.slice(-8) || ""} | Shopping Hub`} />
      <Navigation />

      <div className="min-h-screen bg-gray-50 py-10 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back link */}
          <Link
            to="/orders"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition mb-6"
          >
            <ArrowLeft size={18} />
            Back to My Orders
          </Link>

          {loading ? (
            <div className="py-24 flex justify-center">
              <Loading />
            </div>
          ) : error || !order ? (
            <div className="bg-red-50 border border-red-200 text-red-700 p-8 rounded-2xl text-center">
              <AlertCircle className="mx-auto mb-3 text-red-500" size={36} />
              <h2 className="text-xl font-bold mb-2">Order Not Found</h2>
              <p className="text-sm">{error || "Unable to find the requested order."}</p>
              <Link
                to="/orders"
                className="mt-5 inline-block bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700"
              >
                View All Orders
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Order Header Card */}
              <div className="bg-white rounded-2xl border shadow-sm p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      Order Details
                    </h1>
                    <p className="text-sm text-gray-500 mt-1 font-mono">
                      ID: {order._id}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-gray-400 block">Date Placed</span>
                    <span className="text-sm font-semibold text-gray-700 flex items-center gap-1.5 justify-end">
                      <Calendar size={14} />
                      {formattedDate(order.createdAt)}
                    </span>
                  </div>
                </div>

                {/* Status Stepper */}
                <div className="pt-8 pb-4">
                  <div className="relative flex items-center justify-between max-w-xl mx-auto">
                    {/* Progress Bar background */}
                    <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-gray-200 z-0" />
                    {/* Active Progress Bar */}
                    <div
                      className="absolute top-1/2 left-0 -translate-y-1/2 h-1 bg-blue-600 transition-all duration-500 z-0"
                      style={{
                        width: `${(currentStep / (steps.length - 1)) * 100}%`,
                      }}
                    />

                    {steps.map((step, idx) => {
                      const Icon = step.icon;
                      const isCompleted = idx <= currentStep;
                      return (
                        <div
                          key={step.label}
                          className="relative z-10 flex flex-col items-center"
                        >
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition ${
                              isCompleted
                                ? "bg-blue-600 border-blue-600 text-white"
                                : "bg-white border-gray-300 text-gray-400"
                            }`}
                          >
                            <Icon size={18} />
                          </div>
                          <span
                            className={`text-xs font-semibold mt-2 ${
                              isCompleted ? "text-blue-600" : "text-gray-400"
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Shipping & Payment Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Shipping Info */}
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
                    <MapPin className="text-blue-600" size={20} />
                    Shipping Address
                  </h2>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p className="font-semibold text-gray-900">{order.user?.name || "Customer"}</p>
                    <p>{order.shippingAddress?.address}</p>
                    <p>
                      {order.shippingAddress?.city}, {order.shippingAddress?.state} -{" "}
                      {order.shippingAddress?.pinCode}
                    </p>
                    <p>{order.shippingAddress?.country}</p>
                    <p className="flex items-center gap-2 text-gray-700 pt-2 border-t font-medium">
                      <Phone size={14} className="text-blue-600" />
                      {order.shippingAddress?.phoneNo}
                    </p>
                  </div>
                </div>

                {/* Payment Info */}
                <div className="bg-white rounded-2xl border shadow-sm p-6">
                  <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-4">
                    <CreditCard className="text-blue-600" size={20} />
                    Payment Information
                  </h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Method</span>
                      <span className="font-semibold text-gray-800">
                        {order.paymentInfo?.id?.startsWith("COD")
                          ? "Cash on Delivery"
                          : "Online Payment"}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500">Status</span>
                      <span
                        className={`font-semibold px-2.5 py-0.5 rounded-full text-xs ${
                          order.paymentInfo?.status?.toLowerCase() === "paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {order.paymentInfo?.status || "Pending"}
                      </span>
                    </div>
                    {order.paidAt && (
                      <div className="flex justify-between items-center text-xs text-gray-400">
                        <span>Paid At</span>
                        <span>{formattedDate(order.paidAt)}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Ordered Items */}
              <div className="bg-white rounded-2xl border shadow-sm p-6 sm:p-8">
                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6">
                  <Package className="text-blue-600" size={20} />
                  Ordered Items ({order.orderItems?.length || 0})
                </h2>

                <div className="divide-y">
                  {order.orderItems?.map((item, idx) => (
                    <div
                      key={idx}
                      className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={item.image || "/placeholder.png"}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-xl border bg-gray-50 flex-shrink-0"
                        />
                        <div>
                          <Link
                            to={item.product ? `/product/${item.product._id || item.product}` : "#"}
                            className="font-semibold text-gray-900 hover:text-blue-600 transition"
                          >
                            {item.name}
                          </Link>
                          <p className="text-sm text-gray-500 mt-1">
                            ₹{Number(item.price || 0).toFixed(2)} × {item.quantity}
                          </p>
                        </div>
                      </div>

                      <span className="font-bold text-gray-900">
                        ₹{(Number(item.price || 0) * Number(item.quantity || 1)).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="mt-8 pt-6 border-t border-gray-100 space-y-3 max-w-xs ml-auto text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{Number(order.itemPrice || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600">
                      {order.shippingPrice === 0 ? "Free" : `₹${order.shippingPrice}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (18% GST)</span>
                    <span>₹{Number(order.taxPrice || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-gray-900 pt-3 border-t">
                    <span>Total Amount</span>
                    <span className="text-blue-600">
                      ₹{Number(order.totalPrice || 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default OrderDetails;
