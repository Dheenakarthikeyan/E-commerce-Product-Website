import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  ShoppingBag,
  Search,
  CheckCircle2,
  Clock,
  Truck,
  Trash2,
  Eye,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
import toast from "react-hot-toast";
import Loading from "../components/Loader";
import PageTitle from "../components/PageTitle";
import { formattedDate } from "../util/formatter";

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [statusTarget, setStatusTarget] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/v1/admin/orders", {
        withCredentials: true,
      });
      if (data.success) {
        setOrders(data.orders || []);
        setTotalAmount(data.totalAmount || 0);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const filteredOrders = orders.filter((ord) => {
    const matchesSearch =
      ord._id?.toLowerCase().includes(search.toLowerCase()) ||
      ord.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      ord.user?.email?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      statusFilter === "All" || ord.orderStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Handle Order Status Update
  const handleUpdateStatus = async () => {
    if (!statusTarget || !selectedStatus) return;

    try {
      setUpdatingStatus(true);
      const { data } = await axios.put(
        `/api/v1/admin/order/${statusTarget._id}`,
        { status: selectedStatus },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success(`Order status updated to ${selectedStatus}!`);
        setOrders((prev) =>
          prev.map((o) =>
            o._id === statusTarget._id ? { ...o, orderStatus: selectedStatus } : o
          )
        );
        setStatusTarget(null);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update order status");
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Handle Order Deletion
  const handleDeleteOrder = async () => {
    if (!deleteTarget) return;

    try {
      setDeleting(true);
      const { data } = await axios.delete(
        `/api/v1/admin/order/${deleteTarget._id}`,
        { withCredentials: true }
      );

      if (data.success) {
        toast.success("Order deleted successfully");
        setOrders((prev) => prev.filter((o) => o._id !== deleteTarget._id));
        setDeleteTarget(null);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete order");
    } finally {
      setDeleting(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
            <CheckCircle2 size={13} />
            Delivered
          </span>
        );
      case "shipped":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
            <Truck size={13} />
            Shipped
          </span>
        );
      case "processing":
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
            <Clock size={13} />
            {status || "Processing"}
          </span>
        );
    }
  };

  return (
    <>
      <PageTitle title="Orders Management | Admin" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <ShoppingBag className="text-blue-600" size={26} />
              Customer Orders & Fulfillment
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Track customer purchases, update fulfillment status, and review receipts.
            </p>
          </div>

          <div className="bg-white border rounded-xl px-5 py-3 shadow-sm flex items-center gap-3">
            <TrendingUp size={22} className="text-green-600" />
            <div>
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">
                Total Revenue
              </span>
              <span className="text-lg font-black text-gray-900">
                ₹{Number(totalAmount || 0).toLocaleString("en-IN", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by Order ID or customer name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Status:
            </span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="All">All Statuses</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
            <span className="text-xs text-gray-400 ml-2">
              ({filteredOrders.length} orders)
            </span>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          {loading ? (
            <div className="py-24 flex justify-center">
              <Loading />
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="py-20 text-center text-gray-500">
              <ShoppingBag size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="font-semibold text-lg text-gray-700">No orders found</p>
              <p className="text-sm mt-1">Try adjusting your search or status filter.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                    <th className="py-3.5 px-4">Order ID</th>
                    <th className="py-3.5 px-4">Customer</th>
                    <th className="py-3.5 px-4">Items</th>
                    <th className="py-3.5 px-4">Total Amount</th>
                    <th className="py-3.5 px-4">Fulfillment Status</th>
                    <th className="py-3.5 px-4">Date Placed</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-gray-700">
                  {filteredOrders.map((ord) => {
                    const isDelivered = ord.orderStatus === "Delivered";

                    return (
                      <tr key={ord._id} className="hover:bg-gray-50/60 transition">
                        {/* Order ID */}
                        <td className="py-3.5 px-4 font-mono text-xs text-gray-700 font-semibold">
                          {ord._id}
                        </td>

                        {/* Customer */}
                        <td className="py-3.5 px-4">
                          <p className="font-semibold text-gray-900">
                            {ord.user?.name || "Customer"}
                          </p>
                          <p className="text-xs text-gray-400">
                            {ord.user?.email || "No email"}
                          </p>
                        </td>

                        {/* Items */}
                        <td className="py-3.5 px-4">
                          <span className="font-medium text-gray-700">
                            {ord.orderItems?.length || 0} item(s)
                          </span>
                        </td>

                        {/* Total Price */}
                        <td className="py-3.5 px-4 font-bold text-gray-900">
                          ₹{Number(ord.totalPrice || 0).toFixed(2)}
                        </td>

                        {/* Status */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-2">
                            {getStatusBadge(ord.orderStatus)}
                            {!isDelivered && (
                              <button
                                onClick={() => {
                                  setStatusTarget(ord);
                                  setSelectedStatus(
                                    ord.orderStatus === "Processing"
                                      ? "Shipped"
                                      : "Delivered"
                                  );
                                }}
                                className="text-xs font-semibold text-blue-600 hover:text-blue-800 underline ml-1"
                              >
                                Advance →
                              </button>
                            )}
                          </div>
                        </td>

                        {/* Date */}
                        <td className="py-3.5 px-4 text-xs text-gray-500">
                          {formattedDate(ord.createdAt)}
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              to={`/order/${ord._id}`}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition"
                              title="View Order Details"
                            >
                              <Eye size={17} />
                            </Link>

                            <button
                              onClick={() => setDeleteTarget(ord)}
                              disabled={!isDelivered}
                              className={`p-1.5 rounded-md transition ${
                                isDelivered
                                  ? "text-gray-400 hover:text-red-600 hover:bg-red-50"
                                  : "text-gray-200 cursor-not-allowed"
                              }`}
                              title={
                                isDelivered
                                  ? "Delete Delivered Order"
                                  : "Only delivered orders can be deleted"
                              }
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Update Status Modal */}
      {statusTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
              <Truck size={24} />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-900">
                Update Order Status
              </h3>
              <p className="text-xs text-gray-500 mt-1 font-mono">
                Order: {statusTarget._id}
              </p>
            </div>

            <div className="py-2">
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                Select New Status:
              </label>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full border rounded-lg p-2.5 text-sm font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStatusTarget(null)}
                className="flex-1 py-2.5 px-4 border rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleUpdateStatus}
                disabled={updatingStatus}
                className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg text-sm font-semibold transition"
              >
                {updatingStatus ? "Updating..." : "Confirm Status"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Order Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <AlertCircle size={24} />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-900">Delete Order</h3>
              <p className="text-sm text-gray-500 mt-2">
                Are you sure you want to permanently delete order{" "}
                <span className="font-mono text-gray-800 font-semibold">
                  {deleteTarget._id}
                </span>
                ? This action will remove the record from store history.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="flex-1 py-2.5 px-4 border rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteOrder}
                disabled={deleting}
                className="flex-1 py-2.5 px-4 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-lg text-sm font-semibold transition"
              >
                {deleting ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default OrderList;