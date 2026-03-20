import { useEffect, useState } from "react";
import API from "../api/api";

export default function DashboardCards() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/orders/analytics/summary").then(res => {
      setData(res.data);
    });
  }, []);

  if (!data) return null;

  return (
    <div className="grid grid-cols-4 gap-4">

      <Card title="Total Orders" value={data.totalOrders} color="bg-gray-100" />
      <Card title="Pending" value={data.pending} color="bg-yellow-100" />
      <Card title="Sent" value={data.sent} color="bg-blue-100" />
      <Card title="Received" value={data.received} color="bg-green-100" />

    </div>
  );
}

function Card({ title, value, color }) {
  return (
    <div className={`${color} p-4 rounded-xl shadow`}>
      <p className="text-sm text-gray-600">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}