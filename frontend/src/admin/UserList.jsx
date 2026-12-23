import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import {
  Users,
  Search,
  Shield,
  UserCheck,
  Trash2,
  AlertCircle,
  ShieldAlert,
} from "lucide-react";
import toast from "react-hot-toast";
import Loading from "../components/Loader";
import PageTitle from "../components/PageTitle";
import { formattedDate } from "../util/formatter";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [roleModalTarget, setRoleModalTarget] = useState(null);
  const [selectedRole, setSelectedRole] = useState("user");
  const [updatingRole, setUpdatingRole] = useState(false);

  const currentLoggedInUser = useSelector((state) => state.user.user);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/v1/admin/users", {
        withCredentials: true,
      });
      if (data.success) {
        setUsers(data.users || data.user || []);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === "All" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  // Handle Role Change
  const handleRoleUpdate = async () => {
    if (!roleModalTarget) return;

    try {
      setUpdatingRole(true);
      const { data } = await axios.put(
        `/api/v1/admin/user/${roleModalTarget._id}`,
        { role: selectedRole },
        { withCredentials: true }
      );

      if (data.success) {
        toast.success(`Role for ${roleModalTarget.name} updated to ${selectedRole}!`);
        setUsers((prev) =>
          prev.map((u) =>
            u._id === roleModalTarget._id ? { ...u, role: selectedRole } : u
          )
        );
        setRoleModalTarget(null);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update user role");
    } finally {
      setUpdatingRole(false);
    }
  };

  // Handle Delete User
  const handleDeleteUser = async () => {
    if (!deleteTarget) return;

    if (deleteTarget._id === currentLoggedInUser?._id) {
      toast.error("You cannot delete your own admin account!");
      return;
    }

    try {
      setDeleting(true);
      const { data } = await axios.delete(
        `/api/v1/admin/user/${deleteTarget._id}`,
        { withCredentials: true }
      );

      if (data.success) {
        toast.success("User deleted successfully");
        setUsers((prev) => prev.filter((u) => u._id !== deleteTarget._id));
        setDeleteTarget(null);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete user");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <PageTitle title="Users Management | Admin" />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Users className="text-blue-600" size={26} />
              User Administration & Role Management
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              View customer profiles, update user roles, and manage account access.
            </p>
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
              placeholder="Search users by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Role:
            </span>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="All">All Roles</option>
              <option value="admin">Admins Only</option>
              <option value="user">Regular Users</option>
            </select>
            <span className="text-xs text-gray-400 ml-2">
              ({filteredUsers.length} users)
            </span>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          {loading ? (
            <div className="py-24 flex justify-center">
              <Loading />
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="py-20 text-center text-gray-500">
              <Users size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="font-semibold text-lg text-gray-700">No users found</p>
              <p className="text-sm mt-1">Try a different search query or filter.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                    <th className="py-3.5 px-4">User</th>
                    <th className="py-3.5 px-4">Email</th>
                    <th className="py-3.5 px-4">Role</th>
                    <th className="py-3.5 px-4">Joined Date</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-gray-700">
                  {filteredUsers.map((u) => {
                    const isSelf = u._id === currentLoggedInUser?._id;
                    const isAdmin = u.role === "admin";

                    return (
                      <tr key={u._id} className="hover:bg-gray-50/60 transition">
                        {/* Avatar & Name */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={
                                u.avatar?.url ||
                                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                              }
                              alt={u.name}
                              className="w-10 h-10 object-cover rounded-full border bg-gray-50"
                            />
                            <div>
                              <p className="font-semibold text-gray-900 flex items-center gap-1.5">
                                {u.name}
                                {isSelf && (
                                  <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-1.5 py-0.5 rounded">
                                    You
                                  </span>
                                )}
                              </p>
                              <span className="text-[11px] text-gray-400 font-mono">
                                ID: {u._id?.slice(-8)}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* Email */}
                        <td className="py-3.5 px-4 text-gray-600">
                          {u.email}
                        </td>

                        {/* Role Badge */}
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                              isAdmin
                                ? "bg-purple-100 text-purple-700"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            <Shield size={12} />
                            {u.role || "user"}
                          </span>
                        </td>

                        {/* Joined Date */}
                        <td className="py-3.5 px-4 text-gray-500 text-xs">
                          {formattedDate(u.createdAt)}
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {/* Update Role Button */}
                            <button
                              onClick={() => {
                                setRoleModalTarget(u);
                                setSelectedRole(u.role || "user");
                              }}
                              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-md border text-blue-600 hover:bg-blue-50 transition"
                              title="Update Role"
                            >
                              <UserCheck size={14} />
                              Change Role
                            </button>

                            {/* Delete User Button */}
                            <button
                              onClick={() => setDeleteTarget(u)}
                              disabled={isSelf}
                              className={`p-1.5 rounded-md transition ${
                                isSelf
                                  ? "text-gray-300 cursor-not-allowed"
                                  : "text-gray-400 hover:text-red-600 hover:bg-red-50"
                              }`}
                              title={
                                isSelf
                                  ? "You cannot delete your own account"
                                  : "Delete User"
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

      {/* Role Update Modal */}
      {roleModalTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto">
              <ShieldAlert size={24} />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-900">Update User Role</h3>
              <p className="text-sm text-gray-500 mt-1">
                Change access privileges for{" "}
                <strong className="text-gray-800">{roleModalTarget.name}</strong>
              </p>
            </div>

            <div className="py-2">
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">
                Select Privilege Level:
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full border rounded-lg p-2.5 text-sm font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="user">Regular User (Customer)</option>
                <option value="admin">Administrator (Full Access)</option>
              </select>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setRoleModalTarget(null)}
                className="flex-1 py-2.5 px-4 border rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRoleUpdate}
                disabled={updatingRole}
                className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg text-sm font-semibold transition"
              >
                {updatingRole ? "Saving..." : "Save Role"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete User Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
              <AlertCircle size={24} />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-gray-900">Remove User</h3>
              <p className="text-sm text-gray-500 mt-2">
                Are you sure you want to delete user{" "}
                <strong className="text-gray-800">{deleteTarget.name}</strong> (
                {deleteTarget.email})? This action will permanently remove their
                profile from the database.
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
                onClick={handleDeleteUser}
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

export default UserList;