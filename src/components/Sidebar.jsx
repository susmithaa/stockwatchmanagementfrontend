import { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login"); // go to login page
  };

  const linkStyle = (path) =>
    `block px-4 py-2 rounded-lg transition-all duration-200 ${
      location.pathname === path
        ? "bg-yellow-500 text-black font-semibold"
        : "hover:bg-gray-800"
    }`;

  return (
    <div className="w-64 bg-black text-white min-h-screen p-6 flex flex-col justify-between">
      {/* Top Section */}
      <div>
        <h1 className="text-2xl font-bold mb-10">StockWatch</h1>

        <nav className="flex flex-col gap-3">
          {user?.role === "admin" && (
            <>
              <Link to="/dashboard" className={linkStyle("/dashboard")}>
                Dashboard
              </Link>
              <Link to="/ingredients" className={linkStyle("/ingredients")}>
                Ingredients
              </Link>
              <Link to="/suppliers" className={linkStyle("/suppliers")}>
                Suppliers
              </Link>
              <Link to="/orders" className={linkStyle("/orders")}>
                Orders
              </Link>
              <Link to="/reports" className={linkStyle("/reports")}>
                Reports
              </Link>
              <Link to="/alerts" className={linkStyle("/alerts")}>
                Alerts
              </Link>
              <Link to="/admin-approval" className={linkStyle("/admin-approval")}>
                Admin Approval
              </Link>
            </>
          )}

          {user?.role === "staff" && (
            <>
              <Link to="/ingredients" className={linkStyle("/ingredients")}>
                Ingredients
              </Link>
              <Link to="/suppliers" className={linkStyle("/suppliers")}>
                Suppliers
              </Link>
              <Link to="/orders" className={linkStyle("/orders")}>
                Orders
              </Link>
            </>
          )}
        </nav>
      </div>

      {/* Bottom Logout */}
      {user && (
        <div>
          <button
            onClick={handleLogout}
            className="w-full bg-red-500 hover:bg-red-600 transition-all py-2 rounded-lg font-semibold"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}