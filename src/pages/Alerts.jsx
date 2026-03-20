import { useEffect, useState } from "react";
import API from "../api/api";

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);

  const fetchAlerts = async () => {
    const res = await API.get("/alerts");
    setAlerts(res.data);
  };

  useEffect(() => {
    fetchAlerts();
  }, []);

  const resolveAlert = async (id) => {
    await API.put(`/alerts/${id}/resolve`);
    fetchAlerts();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">System Alerts</h2>

      <div className="grid grid-cols-3 gap-6">
        {alerts.map((alert) => (
          <div
            key={alert._id}
            className={`p-5 rounded-xl shadow-lg border-l-4 ${
              alert.type === "low-stock"
                ? "border-red-500 bg-red-50"
                : "border-orange-500 bg-orange-50"
            }`}
          >
            <h3 className="font-semibold text-lg">
              {alert.type === "low-stock"
                ? "Low Stock Alert"
                : "Expiry Alert"}
            </h3>

            <p className="mt-2">{alert.message}</p>

            <p className="text-sm mt-2 text-gray-600">
              Ingredient: {alert.ingredient?.name}
            </p>

            {!alert.resolved && (
              <button
                onClick={() => resolveAlert(alert._id)}
                className="mt-4 bg-black text-white px-4 py-1 rounded"
              >
                Mark Resolved
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}