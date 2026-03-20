import { useEffect, useState } from "react";
import API from "../api/api";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  Cell,
} from "recharts";

export default function Reports() {
  const [monthlyTrend, setMonthlyTrend] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [topUsed, setTopUsed] = useState([]);
  const [stockOverview, setStockOverview] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);

      const trend = await API.get("/reports/monthly-trend");
      const category = await API.get("/reports/category-distribution");
      const top = await API.get("/reports/top-used");
      const overview = await API.get("/reports/stock-overview");

      setMonthlyTrend(trend.data);
      setCategoryData(category.data);
      setTopUsed(top.data);
      setStockOverview(overview.data);
    } catch (error) {
      console.error("Error fetching reports:", error);
    } finally {
      setLoading(false);
    }
  };

  const getColor = (index, total) => {
    const hue = (index * 360) / total;
    return `hsl(${hue}, 70%, 50%)`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading Reports...
      </div>
    );
  }

  const ChartCard = ({ title, children }) => (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h3 className="text-lg font-semibold mb-6 text-gray-700">{title}</h3>
      {children}
    </div>
  );

  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      {/* Title */}
      <h1 className="text-3xl font-bold mb-10 text-gray-800">
        Reports & Analytics
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Monthly Usage */}
        <ChartCard title="Monthly Usage Trend">
          {monthlyTrend.length === 0 ? (
            <p>No usage data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="totalUsed"
                  stroke="#4f46e5"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

        {/* Category Distribution */}
        <ChartCard title="Category Distribution">
          {categoryData.length === 0 ? (
            <p>No category data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="count"
                  nameKey="_id"
                  outerRadius={110}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={getColor(index, categoryData.length)}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

               
        {/* Stock Overview */}
        <ChartCard title="Current Stock Overview">
          {stockOverview.length === 0 ? (
            <p>No stock data available</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stockOverview}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="quantity">
                  {stockOverview.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={getColor(index, stockOverview.length)}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </ChartCard>

      </div>
    </div>
  );
}