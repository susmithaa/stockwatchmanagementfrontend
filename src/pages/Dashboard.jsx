import { useEffect, useState } from "react";
import API from "../api/api";
import StatCard from "../components/StatCard";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

export default function Dashboard() {
  const [stats, setStats] = useState({});
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      const res = await API.get("/dashboard");
      setStats(res.data);
      setTrendData(res.data.monthlyOrders || []);
    };

    fetchDashboard();
  }, []);

  const monthLabels = trendData.map(
    (item) => `${item._id.month}/${item._id.year}`
  );

  const orderCounts = trendData.map((item) => item.count);

  const chartData = {
    labels: monthLabels,
    datasets: [
      {
        label: "Monthly Orders",
        data: orderCounts,
        backgroundColor: "#4f46e5",
        borderRadius: 6,
      },
    ],
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      {/* Page Title */}
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Dashboard Overview
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-10">
        <StatCard title="Ingredients" value={stats.totalIngredients || 0} />
        <StatCard title="Low Stock" value={stats.lowStock || 0} />
        <StatCard title="Suppliers" value={stats.totalSuppliers || 0} />
        <StatCard title="Orders" value={stats.totalOrders || 0} />
        <StatCard title="Active Alerts" value={stats.activeAlerts || 0} />
      </div>

      {/* Chart Section */}
      <div className="bg-gradient-to-br from-indigo-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100">

  <div className="flex items-center justify-between mb-6">
    <div>
      <h2 className="text-2xl font-bold text-gray-800">
        Monthly Orders Trend
      </h2>
      <p className="text-gray-500 text-sm">
        Track restaurant orders over time
      </p>
    </div>

    <div className="bg-indigo-100 text-indigo-700 px-4 py-2 rounded-lg text-sm font-medium">
      Analytics
    </div>
  </div>

  {trendData.length === 0 ? (
    <div className="text-center text-gray-400 py-20">
      No order data available
    </div>
  ) : (
    <div className="h-[350px]">
      <Bar
        data={{
          labels: trendData.map(
            (item) => `${item._id.month}/${item._id.year}`
          ),
          datasets: [
            {
              label: "Orders",
              data: trendData.map((item) => item.count),
              backgroundColor: [
                "#6366F1",
                "#818CF8",
                "#A5B4FC",
                "#C7D2FE",
                "#E0E7FF",
              ],
              borderRadius: 8,
              barThickness: 40,
            },
          ],
        }}
        options={{
          plugins: {
            legend: {
              display: false,
            },
          },
          scales: {
            x: {
              grid: {
                display: false,
              },
            },
            y: {
              grid: {
                color: "#fcfcfc",
              },
            },
          },
        }}
      />
    </div>
  )}
</div>
    </div>
  );
}