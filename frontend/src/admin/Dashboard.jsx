import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  AlertTriangle,
  ArrowRight,
  PlusCircle,
  TrendingUp,
} from "lucide-react";
import Loading from "../components/Loader";
import PageTitle from "../components/PageTitle";

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalAmount: 0,
    ordersCount: 0,
    productsCount: 0,
    outOfStockCount: 0,
    usersCount: 0,
    recentOrders: [],
    lowStockProducts: [],
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const [productsRes, ordersRes, usersRes] = await Promise.allSettled([
          axios.get("/api/v1/admin/products", { withCredentials: true }),
          axios.get("/api/v1/admin/orders", { withCredentials: true }),
          axios.get("/api/v1/admin/users", { withCredentials: true }),
        ]);

        let products = [];
        if (productsRes.status === "fulfilled" && productsRes.value.data.products) {
          products = productsRes.value.data.products;
        }

        let orders = [];
        let totalAmount = 0;
        if (ordersRes.status === "fulfilled" && ordersRes.value.data.orders) {
          orders = ordersRes.value.data.orders;
          totalAmount = ordersRes.value.data.totalAmount || 0;
        }

        let users = [];
        if (usersRes.status === "fulfilled") {
          users = usersRes.value.data.users || usersRes.value.data.user || [];
        }

        const outOfStock = products.filter((p) => Number(p.stock) <= 0);
        const lowStock = products.filter((p) => Number(p.stock) > 0 && Number(p.stock) <= 5);

        setStats({
          totalAmount,
          ordersCount: orders.length,
          productsCount: products.length,
          outOfStockCount: outOfStock.length,
          usersCount: users.length,
          recentOrders: orders.slice(0, 5),
          lowStockProducts: lowStock.slice(0, 5),
        });
      } catch (err) {
        console.error("Dashboard data load error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="py-24 flex justify-center">
        <Loading />
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Sales",
      value: `₹${Number(stats.totalAmount || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
      icon: DollarSign,
      color: "from-emerald-500 to-green-600",
      link: "/admin/orders",
      linkLabel: "View Orders",
    },
    {
      title: "Total Orders",
      value: stats.ordersCount,
      icon: ShoppingBag,
      color: "from-blue-500 to-blue-600",
      link: "/admin/orders",
      linkLabel: "Manage Orders",
    },
    {
      title: "Total Products",
      value: stats.productsCount,
      icon: Package,
      color: "from-indigo-500 to-purple-600",
      link: "/admin/products",
      linkLabel: "View Catalog",
    },
    {
      title: "Registered Users",
      value: stats.usersCount,
      icon: Users,
      color: "from-violet-500 to-pink-600",
      link: "/admin/users",
      linkLabel: "Manage Users",
    },
  ];

  return (
    <>
      <PageTitle title="Admin Dashboard | Shopping Hub" />

      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <TrendingUp className="text-blue-600" size={26} />
              Store Performance & Analytics
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Real-time summary of sales, inventory, and customer activity.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/admin/product/new"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-sm transition"
            >
              <PlusCircle size={18} />
              Add New Product
            </Link>
          </div>
        </div>

        {/* Out of Stock Alert Banner */}
        {stats.outOfStockCount > 0 && (
          <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="text-amber-600" size={22} />
              <div>
                <p className="font-semibold text-sm">
                  Inventory Alert: {stats.outOfStockCount} item(s) are completely out of stock!
                </p>
                <p className="text-xs text-amber-700 mt-0.5">
                  Update product stock levels to resume sales for those items.
                </p>
              </div>
            </div>
            <Link
              to="/admin/products"
              className="text-xs font-bold text-amber-800 hover:text-amber-950 underline ml-4 flex-shrink-0"
            >
              Update Stock →
            </Link>
          </div>
        )}

        {/* Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {statCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border shadow-sm p-6 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} text-white flex items-center justify-center shadow-md`}
                  >
                    <Icon size={24} />
                  </div>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Metrics
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="text-2xl font-black text-gray-900">
                    {card.value}
                  </h3>
                  <p className="text-xs font-medium text-gray-500 mt-1">
                    {card.title}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                  <Link
                    to={card.link}
                    className="text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center gap-1"
                  >
                    {card.linkLabel}
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Management Shortcuts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            to="/admin/products"
            className="bg-white rounded-xl border p-5 shadow-sm hover:border-blue-500 hover:shadow-md transition group"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
                <Package size={20} />
              </div>
              <h4 className="font-bold text-gray-800">Product Management</h4>
            </div>
            <p className="text-xs text-gray-500">
              Quickly update stocks, increase/decrease prices, edit descriptions, or remove products.
            </p>
          </Link>

          <Link
            to="/admin/orders"
            className="bg-white rounded-xl border p-5 shadow-sm hover:border-blue-500 hover:shadow-md transition group"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-lg bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition">
                <ShoppingBag size={20} />
              </div>
              <h4 className="font-bold text-gray-800">Order Fulfillment</h4>
            </div>
            <p className="text-xs text-gray-500">
              Review customer orders, transition order statuses (Processing, Shipped, Delivered).
            </p>
          </Link>

          <Link
            to="/admin/users"
            className="bg-white rounded-xl border p-5 shadow-sm hover:border-blue-500 hover:shadow-md transition group"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition">
                <Users size={20} />
              </div>
              <h4 className="font-bold text-gray-800">User Administration</h4>
            </div>
            <p className="text-xs text-gray-500">
              Manage customer accounts, promote users to admin role, or delete user records.
            </p>
          </Link>
        </div>

        {/* Recent Orders Preview */}
        <div className="bg-white rounded-2xl border shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-gray-900 text-lg">Recent Customer Orders</h3>
            <Link
              to="/admin/orders"
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              View All ({stats.ordersCount})
            </Link>
          </div>

          {stats.recentOrders.length === 0 ? (
            <p className="text-sm text-gray-500 py-6 text-center">No orders recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Items</th>
                    <th className="py-3 px-4">Total Amount</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-gray-700">
                  {stats.recentOrders.map((ord) => (
                    <tr key={ord._id} className="hover:bg-gray-50/50">
                      <td className="py-3 px-4 font-mono text-xs text-gray-600">
                        {ord._id}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            ord.orderStatus === "Delivered"
                              ? "bg-green-100 text-green-700"
                              : ord.orderStatus === "Shipped"
                              ? "bg-indigo-100 text-indigo-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {ord.orderStatus}
                        </span>
                      </td>
                      <td className="py-3 px-4">{ord.orderItems?.length || 0} item(s)</td>
                      <td className="py-3 px-4 font-semibold text-gray-900">
                        ₹{Number(ord.totalPrice || 0).toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Link
                          to={`/order/${ord._id}`}
                          className="text-xs font-bold text-blue-600 hover:text-blue-800"
                        >
                          Details →
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;