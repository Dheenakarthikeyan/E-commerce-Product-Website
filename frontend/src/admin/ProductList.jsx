import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Package,
  PlusCircle,
  Search,
  Edit,
  Trash2,
  Plus,
  Minus,
  Check,
  X,
  AlertCircle,
  ChevronDown,
} from "lucide-react";
import toast from "react-hot-toast";
import Loading from "../components/Loader";
import PageTitle from "../components/PageTitle";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Edit modal / inline editing state
  const [editingId, setEditingId] = useState(null);
  const [editPrice, setEditPrice] = useState("");
  const [editStock, setEditStock] = useState("");
  const [updating, setUpdating] = useState(false);

  // Delete modal state
  const [deleteProductTarget, setDeleteProductTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/v1/admin/products", {
        withCredentials: true,
      });
      if (data.success) {
        setProducts(data.products || []);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = [
    "All",
    ...new Set(products.map((p) => p.category).filter(Boolean)),
  ];

  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Start editing a product row
  const startEditing = (p) => {
    setEditingId(p._id);
    setEditPrice(p.price);
    setEditStock(p.stock);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditPrice("");
    setEditStock("");
  };

  // Save quick price & stock update
  const handleQuickUpdate = async (id) => {
    const numPrice = Number(editPrice);
    const numStock = Number(editStock);

    if (isNaN(numPrice) || numPrice < 0) {
      toast.error("Please enter a valid price");
      return;
    }
    if (isNaN(numStock) || numStock < 0) {
      toast.error("Please enter a valid stock count");
      return;
    }

    try {
      setUpdating(true);
      const { data } = await axios.put(
        `/api/v1/admin/product/${id}`,
        {
          price: numPrice,
          stock: numStock,
        },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success("Product updated successfully!");
        setProducts((prev) =>
          prev.map((p) =>
            p._id === id ? { ...p, price: numPrice, stock: numStock } : p
          )
        );
        cancelEditing();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update product");
    } finally {
      setUpdating(false);
    }
  };

  // Quick single adjustment helper (+ or - stock directly)
  const adjustStockDirectly = async (p, delta) => {
    const newStock = Math.max(0, Number(p.stock) + delta);
    try {
      const { data } = await axios.put(
        `/api/v1/admin/product/${p._id}`,
        { stock: newStock },
        { withCredentials: true }
      );
      if (data.success) {
        toast.success(`Stock adjusted to ${newStock}`);
        setProducts((prev) =>
          prev.map((item) =>
            item._id === p._id ? { ...item, stock: newStock } : item
          )
        );
      }
    } catch (err) {
      toast.error("Stock adjustment failed");
    }
  };

  // Quick price adjustment helper (+ or - ₹50 directly)
  const adjustPriceDirectly = async (p, delta) => {
    const newPrice = Math.max(1, Number(p.price) + delta);
    try {
      const { data } = await axios.put(
        `/api/v1/admin/product/${p._id}`,
        { price: newPrice },
        { withCredentials: true }
      );
      if (data.success) {
        toast.success(`Price adjusted to ₹${newPrice}`);
        setProducts((prev) =>
          prev.map((item) =>
            item._id === p._id ? { ...item, price: newPrice } : item
          )
        );
      }
    } catch (err) {
      toast.error("Price adjustment failed");
    }
  };

  // Confirm delete product
  const handleDeleteProduct = async () => {
    if (!deleteProductTarget) return;

    try {
      setDeleting(true);
      const { data } = await axios.delete(
        `/api/v1/admin/product/${deleteProductTarget._id}`,
        { withCredentials: true }
      );
      if (data.success) {
        toast.success("Product deleted successfully");
        setProducts((prev) =>
          prev.filter((p) => p._id !== deleteProductTarget._id)
        );
        setDeleteProductTarget(null);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <PageTitle title="Products Management | Admin" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Package className="text-blue-600" size={26} />
              Product Catalog & Stock Management
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Update inventory stocks, adjust prices, edit details, or remove products.
            </p>
          </div>

          <Link
            to="/admin/product/new"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-sm transition"
          >
            <PlusCircle size={18} />
            Create Product
          </Link>
        </div>

        {/* Filter Bar */}
        <div className="bg-white rounded-xl border p-4 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search products by title or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Category:
            </span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <span className="text-xs text-gray-400 ml-2">
              ({filteredProducts.length} items)
            </span>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          {loading ? (
            <div className="py-24 flex justify-center">
              <Loading />
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-20 text-center text-gray-500">
              <Package size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="font-semibold text-lg text-gray-700">No products found</p>
              <p className="text-sm mt-1">Try adjusting your search or category filter.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                    <th className="py-3.5 px-4">Product</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Price (₹)</th>
                    <th className="py-3.5 px-4">Stock Level</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-gray-700">
                  {filteredProducts.map((p) => {
                    const isEditing = editingId === p._id;
                    const stock = Number(p.stock || 0);

                    return (
                      <tr key={p._id} className="hover:bg-gray-50/60 transition">
                        {/* Image & Name */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.images?.[0]?.url || "/placeholder.png"}
                              alt={p.name}
                              className="w-12 h-12 object-cover rounded-lg border bg-gray-50 flex-shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="font-semibold text-gray-900 truncate max-w-xs">
                                {p.name}
                              </p>
                              <span className="text-[11px] text-gray-400 font-mono">
                                ID: {p._id?.slice(-8)}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="py-3.5 px-4">
                          <span className="inline-block px-2.5 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-700">
                            {p.category || "General"}
                          </span>
                        </td>

                        {/* Price (with Increase / Decrease) */}
                        <td className="py-3.5 px-4">
                          {isEditing ? (
                            <div className="flex items-center gap-1.5 w-32">
                              <span className="text-gray-500 font-bold">₹</span>
                              <input
                                type="number"
                                value={editPrice}
                                onChange={(e) => setEditPrice(e.target.value)}
                                className="w-full border rounded px-2 py-1 text-sm font-semibold outline-none focus:ring-1 focus:ring-blue-500"
                              />
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-gray-900">
                                ₹{Number(p.price || 0).toFixed(2)}
                              </span>
                              <div className="flex flex-col gap-0.5">
                                <button
                                  title="Increase Price by ₹50"
                                  onClick={() => adjustPriceDirectly(p, 50)}
                                  className="w-4 h-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded flex items-center justify-center text-[10px]"
                                >
                                  ▲
                                </button>
                                <button
                                  title="Decrease Price by ₹50"
                                  onClick={() => adjustPriceDirectly(p, -50)}
                                  className="w-4 h-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded flex items-center justify-center text-[10px]"
                                >
                                  ▼
                                </button>
                              </div>
                            </div>
                          )}
                        </td>

                        {/* Stock (with Quick Update) */}
                        <td className="py-3.5 px-4">
                          {isEditing ? (
                            <div className="flex items-center gap-1.5 w-28">
                              <input
                                type="number"
                                value={editStock}
                                onChange={(e) => setEditStock(e.target.value)}
                                className="w-full border rounded px-2 py-1 text-sm font-semibold outline-none focus:ring-1 focus:ring-blue-500"
                              />
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <button
                                title="Decrease Stock (-1)"
                                onClick={() => adjustStockDirectly(p, -1)}
                                className="w-6 h-6 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="font-semibold text-gray-800 min-w-8 text-center">
                                {stock}
                              </span>
                              <button
                                title="Increase Stock (+1)"
                                onClick={() => adjustStockDirectly(p, 1)}
                                className="w-6 h-6 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          )}
                        </td>

                        {/* Stock Status */}
                        <td className="py-3.5 px-4">
                          {stock <= 0 ? (
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                              Out of Stock
                            </span>
                          ) : stock <= 5 ? (
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
                              Low Stock ({stock})
                            </span>
                          ) : (
                            <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                              In Stock
                            </span>
                          )}
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-right">
                          {isEditing ? (
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleQuickUpdate(p._id)}
                                disabled={updating}
                                className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded-md transition"
                                title="Save changes"
                              >
                                <Check size={16} />
                              </button>
                              <button
                                onClick={cancelEditing}
                                className="p-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md transition"
                                title="Cancel"
                              >
                                <X size={16} />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => startEditing(p)}
                                className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition"
                                title="Quick Price & Stock Edit"
                              >
                                <Edit size={16} />
                              </button>
                              <Link
                                to={`/admin/product/${p._id}`}
                                className="text-xs text-blue-600 hover:underline font-semibold"
                              >
                                Full Edit
                              </Link>
                              <button
                                onClick={() => setDeleteProductTarget(p)}
                                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition"
                                title="Delete Product"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          )}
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

      {/* Delete Confirmation Modal */}
      {deleteProductTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <AlertCircle size={24} />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-900">Delete Product</h3>
              <p className="text-sm text-gray-500 mt-2">
                Are you sure you want to permanently delete{" "}
                <strong className="text-gray-800">
                  "{deleteProductTarget.name}"
                </strong>
                ? This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteProductTarget(null)}
                className="flex-1 py-2.5 px-4 border rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteProduct}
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

export default ProductList;