import { useEffect, useState } from "react";
import API from "../api/api";

export default function Ingredients() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    unit: "",
    category: "",
    expiryDate: "",
    minStockLevel: 10,
  });

  const [editItem, setEditItem] = useState(null);
  const [stockModal, setStockModal] = useState(null);
  const [stockQuantity, setStockQuantity] = useState("");

  // ================= FETCH =================
  const fetchIngredients = async () => {
    try {
      const res = await API.get("/ingredients");
      setItems(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch ingredients");
    }
  };

  useEffect(() => {
    fetchIngredients();
  }, []);

  // ================= ADD =================
  const handleAdd = async (e) => {
    e.preventDefault();

    if (!form.name || !form.unit || !form.quantity) {
      return alert("Please fill all required fields");
    }

    const payload = {
      name: form.name,
      category: form.category || "",
      quantity: Number(form.quantity),
      unit: form.unit,
      minStockLevel: Number(form.minStockLevel) || 10,
      expiryDate: form.expiryDate || null,
    };

    try {
      const res = await API.post("/ingredients", payload);
      setItems([...items, res.data.ingredient]);

      setForm({
        name: "",
        quantity: "",
        unit: "",
        category: "",
        expiryDate: "",
        minStockLevel: 10,
      });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to add ingredient");
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await API.delete(`/ingredients/${id}`);
      setItems(items.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete ingredient");
    }
  };

  // ================= UPDATE =================
  const handleUpdate = async () => {
    const payload = {
      ...editItem,
      quantity: Number(editItem.quantity),
      minStockLevel: Number(editItem.minStockLevel),
      expiryDate: editItem.expiryDate || null,
      category: editItem.category || "",
    };

    try {
      const res = await API.put(`/ingredients/${editItem._id}`, payload);
      setItems(
        items.map((item) =>
          item._id === editItem._id ? res.data.updated : item
        )
      );
      setEditItem(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update ingredient");
    }
  };

  // ================= STOCK ACTION =================
  const handleStockAction = async (type) => {
    if (!stockQuantity) return;

    const url =
      type === "usage"
        ? `/ingredients/use/${stockModal._id}`
        : `/ingredients/restock/${stockModal._id}`;

    try {
      await API.post(url, { quantity: Number(stockQuantity) });
      setStockModal(null);
      setStockQuantity("");
      fetchIngredients();
    } catch (err) {
      console.error(err);
      alert("Failed to update stock");
    }
  };

  // ================= HELPERS =================
  const isExpiringSoon = (date) => {
    if (!date) return false;
    const diff = (new Date(date) - new Date()) / (1000 * 60 * 60 * 24);
    return diff <= 5 && diff >= 0;
  };

  const isLowStock = (item) => item.quantity <= item.minStockLevel;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Ingredient Management</h2>

      {/* GLOBAL LOW STOCK ALERT */}
      {items.some((item) => isLowStock(item)) && (
        <div className="bg-red-100 text-red-700 p-4 rounded mb-4 shadow">
          ⚠ Some ingredients are running low!
        </div>
      )}

      {/* ADD FORM */}
      <form
        onSubmit={handleAdd}
        className="bg-white shadow-lg rounded-xl p-5 mb-6 flex flex-wrap gap-3"
      >
        <input
          placeholder="Ingredient Name"
          value={form.name}
          required
          className="border p-2 rounded w-48"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="text"
          placeholder="Category (e.g., Vegetables, Dairy)"
          value={form.category}
          className="border p-2 rounded w-48"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <input
          type="number"
          placeholder="Quantity"
          required
          value={form.quantity}
          className="border p-2 rounded w-32"
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />

        {/* MANUAL UNIT INPUT */}
        <input
          placeholder="Unit (kg, g, L, pcs)"
          value={form.unit}
          required
          className="border p-2 w-32 rounded"
          onChange={(e) => setForm({ ...form, unit: e.target.value })}
        />

        <input
          type="date"
          value={form.expiryDate}
          className="border p-2 rounded"
          onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
        />

        <input
          type="number"
          placeholder="Min Stock"
          value={form.minStockLevel}
          className="border p-2 rounded w-32"
          onChange={(e) =>
            setForm({ ...form, minStockLevel: e.target.value })
          }
        />

        <button className="bg-black text-white px-5 py-2 rounded-xl hover:opacity-80 transition">
          Add Ingredient
        </button>
      </form>

      {/* TABLE */}
      <div className="bg-white shadow-xl rounded-xl overflow-hidden">
        <table className="w-full text-center">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3">Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Unit</th>
              <th>Expiry</th>
              <th>Min</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr
                key={item._id}
                className={`border-t transition ${
                  isLowStock(item)
                    ? "bg-red-50"
                    : isExpiringSoon(item.expiryDate)
                    ? "bg-orange-50"
                    : ""
                }`}
              >
                <td className="p-3 font-medium">{item.name}</td>
                <td>{item.category || "-"}</td>
                <td>{item.quantity}</td>
                <td>{item.unit}</td>
                <td>
                  {item.expiryDate
                    ? new Date(item.expiryDate).toLocaleDateString()
                    : "-"}
                </td>
                <td>{item.minStockLevel}</td>

                <td className="flex justify-center gap-2 py-2">
                  <button
                    onClick={() => setEditItem(item)}
                    className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:opacity-80"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:opacity-80"
                  >
                    Delete
                  </button>

                  <button
                    onClick={() =>
                      setStockModal({ ...item, type: "usage" })
                    }
                    className="bg-yellow-400 px-3 py-1 rounded-lg"
                  >
                    Use
                  </button>

                  <button
                    onClick={() =>
                      setStockModal({ ...item, type: "restock" })
                    }
                    className="bg-green-500 text-white px-3 py-1 rounded-lg"
                  >
                    Restock
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* EDIT MODAL */}
      {editItem && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96">
            <h3 className="text-lg font-semibold mb-4">Edit Ingredient</h3>

            <input
              className="border p-2 w-full mb-3 rounded"
              value={editItem.name}
              onChange={(e) =>
                setEditItem({ ...editItem, name: e.target.value })
              }
            />
            <input
              type="text"
              className="border p-2 w-full mb-3 rounded"
              placeholder="Category"
              value={editItem.category || ""}
              onChange={(e) =>
                setEditItem({ ...editItem, category: e.target.value })
              }
            />
            <input
              type="number"
              className="border p-2 w-full mb-3 rounded"
              value={editItem.quantity}
              onChange={(e) =>
                setEditItem({ ...editItem, quantity: e.target.value })
              }
            />
            {/* MANUAL UNIT INPUT */}
            <input
              placeholder="Unit (kg, g, L, pcs)"
              value={editItem.unit}
              className="border p-2 w-full mb-3 rounded"
              onChange={(e) =>
                setEditItem({ ...editItem, unit: e.target.value })
              }
            />

            <input
              type="date"
              className="border p-2 w-full mb-3 rounded"
              value={
                editItem.expiryDate
                  ? editItem.expiryDate.split("T")[0]
                  : ""
              }
              onChange={(e) =>
                setEditItem({ ...editItem, expiryDate: e.target.value })
              }
            />

            <input
              type="number"
              className="border p-2 w-full mb-3 rounded"
              value={editItem.minStockLevel}
              onChange={(e) =>
                setEditItem({ ...editItem, minStockLevel: e.target.value })
              }
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditItem(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="px-4 py-2 bg-black text-white rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STOCK MODAL */}
      {stockModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80">
            <h3 className="text-lg font-semibold mb-4">
              {stockModal.type === "usage" ? "Use Stock" : "Restock"}
            </h3>

            <input
              type="number"
              placeholder="Enter quantity"
              value={stockQuantity}
              onChange={(e) => setStockQuantity(e.target.value)}
              className="border p-2 w-full mb-4 rounded"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setStockModal(null)}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>

              <button
                onClick={() => handleStockAction(stockModal.type)}
                className="px-4 py-2 bg-black text-white rounded"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}