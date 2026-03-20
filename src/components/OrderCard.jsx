import OrderTimeline from "./OrderTimeline";
import API from "../api/api";

export default function OrderCard({ order, refresh }) {
  const role = localStorage.getItem("role");

  const updateStatus = async (status) => {
    await API.put(`/orders/${order._id}`, { status });
    refresh();
  };

  return (
    <div className="bg-white shadow rounded-xl p-5 space-y-3">

      <div className="flex justify-between">
        <div>
          <h3 className="font-semibold text-lg">
            {order.orderNumber}
          </h3>
          <p className="text-sm text-gray-500">
            Supplier: {order.supplier?.name}
          </p>
        </div>

        <span className={`px-3 py-1 rounded-full text-sm
          ${order.status === "pending" && "bg-yellow-100"}
          ${order.status === "sent" && "bg-blue-100"}
          ${order.status === "received" && "bg-green-100"}
        `}>
          {order.status}
        </span>
      </div>

      {/* Items */}
      <div className="border-t pt-3">
        {order.items.map((item, i) => (
          <div key={i} className="flex justify-between text-sm">
            <span>{item.ingredient?.name}</span>
            <span>{item.quantity}</span>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      {(role === "admin" || role === "manager") && (
        <div className="flex gap-2 pt-3">
          {order.status === "pending" && (
            <button
              onClick={() => updateStatus("sent")}
              className="bg-blue-600 text-white px-3 py-1 rounded"
            >
              Mark Sent
            </button>
          )}

          {order.status === "sent" && (
            <button
              onClick={() => updateStatus("received")}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Mark Received
            </button>
          )}
        </div>
      )}

      {/* Timeline */}
      <OrderTimeline timeline={order.timeline} />

    </div>
  );
}