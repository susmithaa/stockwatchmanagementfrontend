import { useEffect, useState } from "react";
import API from "../api/api";

export default function CreateOrder() {
  const [suppliers, setSuppliers] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [selectedItems, setSelectedItems] = useState([]);
  const [supplier, setSupplier] = useState("");

  useEffect(() => {
    API.get("/suppliers").then(res => setSuppliers(res.data));
    API.get("/ingredients").then(res => setIngredients(res.data));
  }, []);

  const addItem = () => {
    setSelectedItems([...selectedItems, { ingredient: "", quantity: 1 }]);
  };

  const handleChange = (index, field, value) => {
    const updated = [...selectedItems];
    updated[index][field] = value;
    setSelectedItems(updated);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!supplier || selectedItems.length === 0) {
    alert("Please fill all details");
    return;
  }

  await API.post("/orders", {
    supplier,
    items: selectedItems
  });

  alert("Order Created Successfully");

  setSupplier("");
  setSelectedItems([]);
};

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 shadow rounded-xl">
      <h2 className="text-2xl font-bold mb-6">Create New Order</h2>

      <form onSubmit={handleSubmit}>
        <label className="block mb-2 font-medium">Select Supplier</label>
        <select
          className="w-full border p-2 mb-4 rounded"
          onChange={(e) => setSupplier(e.target.value)}
        >
          <option value="">Select</option>
          {suppliers.map(s => (
            <option key={s._id} value={s._id}>
              {s.name}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={addItem}
          className="bg-green-500 text-white px-4 py-2 rounded mb-4"
        >
          + Add Ingredient
        </button>

        {selectedItems.map((item, index) => (
          <div key={index} className="flex gap-4 mb-3">
            <select
              className="border p-2 rounded w-2/3"
              onChange={(e) =>
                handleChange(index, "ingredient", e.target.value)
              }
            >
              <option>Select Ingredient</option>
              {ingredients.map(i => (
                <option key={i._id} value={i._id}>
                  {i.name}
                </option>
              ))}
            </select>

            <input
              type="number"
              className="border p-2 rounded w-1/3"
              placeholder="Qty"
              onChange={(e) =>
                handleChange(index, "quantity", e.target.value)
              }
            />
          </div>
        ))}

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded mt-4"
        >
          Submit Order
        </button>
      </form>
    </div>
  );
}