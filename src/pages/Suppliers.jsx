import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function Suppliers() {
  const [suppliers, setSuppliers] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    const res = await API.get("/suppliers");
    setSuppliers(res.data);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    await API.delete(`/suppliers/${id}`);
    setSuppliers(suppliers.filter((s) => s._id !== id));
  };

  const filteredSuppliers = suppliers.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Suppliers</h2>

        <button
          onClick={() => navigate("/add-supplier")}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow"
        >
          + Add Supplier
        </button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-4 shadow rounded-lg">
          <h3 className="text-gray-500">Total Suppliers</h3>
          <p className="text-2xl font-bold">{suppliers.length}</p>
        </div>

        <div className="bg-white p-4 shadow rounded-lg">
          <h3 className="text-gray-500">With Email</h3>
          <p className="text-2xl font-bold">
            {suppliers.filter((s) => s.email).length}
          </p>
        </div>

        <div className="bg-white p-4 shadow rounded-lg">
          <h3 className="text-gray-500">Without Email</h3>
          <p className="text-2xl font-bold">
            {suppliers.filter((s) => !s.email).length}
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search supplier..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-64"
        />
      </div>

      {/* Supplier Grid */}
      <div className="grid grid-cols-3 gap-6">
        {filteredSuppliers.map((s) => (
          <div key={s._id} className="bg-white p-6 shadow rounded-lg">
            <h3 className="font-bold text-lg mb-2">{s.name}</h3>
            <p className="text-gray-600">{s.email || "No Email"}</p>
            <p className="text-gray-600 mb-4">{s.phone || "No Phone"}</p>

            <div className="flex gap-3">
              <button
                onClick={() => navigate(`/edit-supplier/${s._id}`)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(s._id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {filteredSuppliers.length === 0 && (
          <p className="text-gray-500">No suppliers found.</p>
        )}
      </div>
    </div>
  );
}