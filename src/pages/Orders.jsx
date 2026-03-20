import { useEffect, useState } from "react";
import API from "../api/api";
import jsPDF from "jspdf";


const exportPDF = (order) => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Order Invoice", 20, 20);

    doc.setFontSize(12);
    doc.text(`Supplier: ${order.supplier?.name}`, 20, 40);
    doc.text(`Status: ${order.status}`, 20, 50);

    let y = 70;

    order.items.forEach(item => {
        doc.text(
            `${item.ingredient?.name} - ${item.quantity} ${item.ingredient?.unit}`,
            20,
            y
        );
        y += 10;
    });

    doc.save(`order-${order._id}.pdf`);
};

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [suppliers, setSuppliers] = useState([]);
    const [ingredients, setIngredients] = useState([]);
    const [selectedItems, setSelectedItems] = useState([]);
    const [supplier, setSupplier] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        fetchOrders();
        fetchData();
    }, []);

    const filteredOrders = orders.filter(order => {
        const matchesSearch =
            order.supplier?.name
                ?.toLowerCase()
                .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "all" || order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const fetchOrders = async () => {
        const res = await API.get("/orders");
        setOrders(res.data);
        setLoading(false);
    };

    const fetchData = async () => {
        const suppliersRes = await API.get("/suppliers");
        const ingredientsRes = await API.get("/ingredients");
        setSuppliers(suppliersRes.data);
        setIngredients(ingredientsRes.data);
    };

    const updateStatus = async (id, status) => {
        try {
            const res = await API.put(`/orders/${id}`, { status });

            const updatedOrder = res.data.order;

            // Immediately update state without refresh
            setOrders((prevOrders) =>
                prevOrders.map((order) =>
                    order._id === id ? updatedOrder : order
                )
            );

        } catch (error) {
            console.error(error);
        }
    };
    const addItem = () => {
        setSelectedItems([...selectedItems, { ingredient: "", quantity: 1, unit: "" }]);
    };

    const handleItemChange = (index, field, value) => {
        const updated = [...selectedItems];

        if (field === "ingredient") {
            const selectedIngredient = ingredients.find(
                (ing) => ing._id === value
            );

            updated[index].ingredient = value;
            updated[index].unit = selectedIngredient?.unit || "";
        } else {
            updated[index][field] = value;
        }

        setSelectedItems(updated);
    };

    const handleCreateOrder = async (e) => {
        e.preventDefault();

        await API.post("/orders", {
            supplier,
            items: selectedItems,
        });

        setShowModal(false);
        setSupplier("");
        setSelectedItems([]);
        fetchOrders();
    };

    const totalOrders = orders.length;
    const pending = orders.filter(o => o.status === "pending").length;
    const received = orders.filter(o => o.status === "received").length;
    const cancelled = orders.filter(o => o.status === "cancelled").length;

    if (loading) return <p>Loading...</p>;

    return (
        <div className="p-8">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Order Management</h1>

                {(user?.role === "admin" || user?.role === "manager") && (
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow transition"
                    >
                        + Create Order
                    </button>
                )}
            </div>

            {/* DASHBOARD SUMMARY */}
            <div className="grid grid-cols-4 gap-6 mb-10">
                <SummaryCard title="Total Orders" value={totalOrders} />
                <SummaryCard title="Pending" value={pending} bg="bg-yellow-100" />
                <SummaryCard title="Received" value={received} bg="bg-green-100" />
                <SummaryCard title="Cancelled" value={cancelled} bg="bg-red-100" />
            </div>

            <div className="flex gap-4 mb-6">

                {/* Search */}
                <input
                    type="text"
                    placeholder="Search by supplier..."
                    className="border p-2 rounded w-1/3"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {/* Status Filter */}
                <select
                    className="border p-2 rounded w-1/4 "
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="received">Received</option>
                    <option value="cancelled">Cancelled</option>
                </select>

            </div>


            {/* ORDER CARDS */}
            <div className="space-y-6">
                {filteredOrders.map(order => (
                    <div key={order._id} className="bg-white p-6 rounded-xl shadow">

                        <div className="flex justify-between mb-4">
                            <div>
                                <h3 className="text-lg font-semibold">
                                    Supplier: {order.supplier?.name}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    {new Date(order.createdAt).toLocaleString()}
                                </p>
                            </div>

                            <StatusBadge status={order.status} />
                        </div>


                        {/* Items */}
                        <div className="mb-4">
                            {order.items?.map((item, i) => (
                                <div key={i} className="flex justify-between border-b py-1">
                                    <span>{item.ingredient?.name}</span>
                                    <span>{item.quantity} {item.ingredient?.unit}</span>

                                </div>
                            ))}
                        </div>

                        {/* Status Buttons */}
                        {(user?.role === "admin" || user?.role === "manager") && (
                            <div className="flex gap-3">
                                <button
                                    onClick={() => updateStatus(order._id, "pending")}
                                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                                >
                                    Pending
                                </button>
                                <button
                                    onClick={() => updateStatus(order._id, "received")}
                                    className="bg-green-600 text-white px-3 py-1 rounded"
                                >
                                    Mark Received
                                </button>
                                <button
                                    onClick={() => updateStatus(order._id, "cancelled")}
                                    className="bg-red-600 text-white px-3 py-1 rounded"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={() => exportPDF(order)}
                                    className="bg-blue-600 text-white px-3 py-1 rounded"
                                >
                                    Export Order Details As PDF
                                </button>
                            </div>
                        )}

                        {/* Timeline */}
                        <div className="mt-6 border-t pt-4 text-sm text-gray-600">
                            <p>Created: {new Date(order.createdAt).toLocaleDateString()}</p>
                            {order.status === "received" && (
                                <p>
                                    Completed: {new Date(order.updatedAt).toLocaleDateString()}
                                </p>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* ================= CREATE ORDER MODAL ================= */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
                    <div className="bg-white w-full max-w-2xl p-8 rounded-xl shadow-lg">
                        <h2 className="text-2xl font-bold mb-6">Create New Order</h2>

                        <form onSubmit={handleCreateOrder}>

                            <select
                                className="w-full border p-2 rounded mb-4"
                                value={supplier}
                                onChange={(e) => setSupplier(e.target.value)}
                                required
                            >
                                <option value="">Select Supplier</option>
                                {suppliers.map(s => (
                                    <option key={s._id} value={s._id}>{s.name}</option>
                                ))}
                            </select>

                            <button
                                type="button"
                                onClick={addItem}
                                className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
                            >
                                + Add Ingredient
                            </button>

                            {selectedItems.map((item, index) => (
                                <div key={index} className="flex gap-4 mb-3">
                                    <select
                                        className="border p-2 rounded w-2/3"
                                        onChange={(e) =>
                                            handleItemChange(index, "ingredient", e.target.value)
                                        }
                                        required
                                    >
                                        <option value="">Select Ingredient</option>
                                        {ingredients.map(i => (
                                            <option key={i._id} value={i._id}>{i.name}</option>
                                        ))}
                                    </select>

                                    <input
                                        type="number"
                                        min="1"
                                        className="border p-2 rounded w-1/3"
                                        placeholder="Qty"
                                        onChange={(e) =>
                                            handleItemChange(index, "quantity", e.target.value)
                                        }
                                        required
                                    />
                                </div>
                            ))}

                            <div className="flex justify-end gap-4 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-5 py-2 border rounded"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="bg-green-600 text-white px-6 py-2 rounded"
                                >
                                    Create Order
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

/* ================= Reusable Components ================= */

function SummaryCard({ title, value, bg = "bg-white" }) {
    return (
        <div className={`${bg} p-5 rounded-xl shadow`}>
            <p className="text-gray-600">{title}</p>
            <h2 className="text-2xl font-bold">{value}</h2>
        </div>
    );
}

function StatusBadge({ status }) {
    const colors = {
        pending: "bg-yellow-200",
        received: "bg-green-200",
        cancelled: "bg-red-200",
    };

    return (
        <span className={`px-4 py-1 rounded-full text-sm ${colors[status]}`}>
            {status}
        </span>
    );
}