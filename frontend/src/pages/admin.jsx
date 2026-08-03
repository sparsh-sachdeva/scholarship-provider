import { useEffect, useState } from "react";
import { getAdminDetails, getAllUsers, promoteUser, demoteUser } from "../services/UserApi.js";
import { createScholarship, updateScholarshipById, deleteScholarshipById } from "../services/scholarShipsApi.js";

function Admin() {
  const [admin, setAdmin] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showUsers, setShowUsers] = useState(false);
  const [form, setForm] = useState({
    title: "",
    provider: "",
    description: "",
    eligibilityCriteria: "",
    officialLink: "",
    deadline: "",
    category: "",
    state: "",
    status: "Open",
    amount: "",
  });
  const [scholarshipId, setScholarshipId] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const loadAdminData = async () => {
    try {
      setLoading(true);
      const adminData = await getAdminDetails();
      const usersData = await getAllUsers();
      setAdmin(adminData.admin);
      setUsers(usersData.users || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load admin dashboard");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createScholarship(form);
      setActionMessage("Scholarship added successfully");
      setForm({
        title: "",
        provider: "",
        description: "",
        eligibilityCriteria: "",
        officialLink: "",
        deadline: "",
        category: "",
        state: "",
        status: "Open",
        amount: "",
      });
      await loadAdminData();
    } catch (err) {
      setActionMessage(err.response?.data?.message || "Failed to add scholarship");
    }
  };

  const handlePatch = async (e) => {
    e.preventDefault();
    try {
      await updateScholarshipById(scholarshipId, form);
      setActionMessage("Scholarship updated successfully");
      setScholarshipId("");
      setForm({
        title: "",
        provider: "",
        description: "",
        eligibilityCriteria: "",
        officialLink: "",
        deadline: "",
        category: "",
        state: "",
        status: "Open",
        amount: "",
      });
      await loadAdminData();
    } catch (err) {
      setActionMessage(err.response?.data?.message || "Failed to update scholarship");
    }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      await deleteScholarshipById(scholarshipId);
      setActionMessage("Scholarship removed successfully");
      setScholarshipId("");
      await loadAdminData();
    } catch (err) {
      setActionMessage(err.response?.data?.message || "Failed to remove scholarship");
    }
  };

  const handleRoleChange = async (userId, role) => {
    try {
      if (role === "admin") {
        await demoteUser(userId);
        setActionMessage("User demoted successfully");
      } else {
        await promoteUser(userId);
        setActionMessage("User promoted successfully");
      }
      await loadAdminData();
    } catch (err) {
      setActionMessage(err.response?.data?.message || "Failed to update user role");
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading admin dashboard...</div>;
  }

  if (error) {
    return <div className="p-8 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[28px] bg-white p-6 shadow-lg sm:p-8">
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 p-6 text-white">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="mt-2 text-sm text-blue-100">Admin details and scholarship management</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-blue-700">Name</p>
            <p className="mt-2 text-slate-800">{admin?.name || "-"}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-blue-700">Email</p>
            <p className="mt-2 text-slate-800">{admin?.email || "-"}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-blue-700">Role</p>
            <p className="mt-2 text-slate-800">{admin?.role || "-"}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <p className="text-sm font-semibold text-blue-700">Bookmarks</p>
            <p className="mt-2 text-slate-800">{Array.isArray(admin?.bookmarks) ? admin.bookmarks.length : 0}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <form onSubmit={handleCreate} className="rounded-2xl border border-slate-200 p-5">
            <h2 className="mb-4 text-xl font-bold text-slate-800">Add Scholarship</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input name="title" value={form.title} onChange={handleChange} placeholder="Title" className="rounded-xl border px-3 py-2" />
              <input name="provider" value={form.provider} onChange={handleChange} placeholder="Provider" className="rounded-xl border px-3 py-2" />
              <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="rounded-xl border px-3 py-2" />
              <input name="state" value={form.state} onChange={handleChange} placeholder="State" className="rounded-xl border px-3 py-2" />
              <input name="status" value={form.status} onChange={handleChange} placeholder="Status" className="rounded-xl border px-3 py-2" />
              <input name="amount" value={form.amount} onChange={handleChange} placeholder="Amount" className="rounded-xl border px-3 py-2" />
              <input name="deadline" value={form.deadline} onChange={handleChange} placeholder="Deadline" className="rounded-xl border px-3 py-2 sm:col-span-2" />
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" className="rounded-xl border px-3 py-2 sm:col-span-2" rows="3" />
              <textarea name="eligibilityCriteria" value={form.eligibilityCriteria} onChange={handleChange} placeholder="Eligibility Criteria" className="rounded-xl border px-3 py-2 sm:col-span-2" rows="3" />
              <input name="officialLink" value={form.officialLink} onChange={handleChange} placeholder="Official Link" className="rounded-xl border px-3 py-2 sm:col-span-2" />
            </div>
            <button type="submit" className="mt-4 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white">Add Scholarship</button>
          </form>

          <div className="space-y-4">
            <form onSubmit={handlePatch} className="rounded-2xl border border-slate-200 p-5">
              <h2 className="mb-4 text-xl font-bold text-slate-800">Patch Scholarship By ID</h2>
              <input value={scholarshipId} onChange={(e) => setScholarshipId(e.target.value)} placeholder="Scholarship ID" className="w-full rounded-xl border px-3 py-2" />
              <button type="submit" className="mt-4 rounded-xl bg-amber-500 px-5 py-3 font-semibold text-white">Patch Scholarship</button>
            </form>

            <form onSubmit={handleDelete} className="rounded-2xl border border-slate-200 p-5">
              <h2 className="mb-4 text-xl font-bold text-slate-800">Remove Scholarship By ID</h2>
              <input value={scholarshipId} onChange={(e) => setScholarshipId(e.target.value)} placeholder="Scholarship ID" className="w-full rounded-xl border px-3 py-2" />
              <button type="submit" className="mt-4 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white">Remove Scholarship</button>
            </form>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-200 p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-800">Users</h2>
            <button
              type="button"
              onClick={() => setShowUsers((prev) => !prev)}
              className="rounded-xl bg-slate-800 px-4 py-2 font-semibold text-white"
            >
              {showUsers ? "Hide Users" : "List All Users"}
            </button>
          </div>

          {showUsers && (
            <div className="space-y-3">
              {users.map((userItem) => (
                <div key={userItem._id} className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold text-slate-800">{userItem.name}</p>
                    <p className="text-sm text-slate-600">{userItem.email}</p>
                    <p className="text-sm text-slate-600">Role: {userItem.role}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRoleChange(userItem._id, userItem.role)}
                    className="rounded-xl border border-blue-600 px-4 py-2 font-semibold text-blue-600"
                  >
                    {userItem.role === "admin" ? "Demote" : "Promote"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {actionMessage && <div className="mt-4 rounded-xl bg-green-50 p-3 text-green-700">{actionMessage}</div>}
      </div>
    </div>
  );
}

export default Admin;
