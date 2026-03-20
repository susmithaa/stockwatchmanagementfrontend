import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Ingredients from "./pages/Ingredients";
import Suppliers from "./pages/Suppliers";
import Orders from "./pages/Orders";
import Alerts from "./pages/Alerts";
import Login from "./pages/Login";
import Reports from "./pages/Reports";
import AddSupplier from "./pages/AddSupplier";
import EditSupplier from "./pages/EditSupplier";
import Register from "./pages/Register";
import AdminApproval from "./pages/AdminApproval";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Admin Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute role="admin">
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reports"
              element={
                <ProtectedRoute role="admin">
                  <Reports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/alerts"
              element={
                <ProtectedRoute role="admin">
                  <Alerts />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin-approval"
              element={
                <ProtectedRoute role="admin">
                  <AdminApproval />
                </ProtectedRoute>
              }
            />

            {/* Routes accessible by admin & staff */}
            <Route
              path="/ingredients"
              element={
                <ProtectedRoute roles={["admin", "staff"]}>
                  <Ingredients />
                </ProtectedRoute>
              }
            />
            <Route
              path="/suppliers"
              element={
                <ProtectedRoute roles={["admin", "staff"]}>
                  <Suppliers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders"
              element={
                <ProtectedRoute roles={["admin", "staff"]}>
                  <Orders />
                </ProtectedRoute>
              }
            />

            {/* Add/Edit Supplier */}
            <Route
              path="/add-supplier"
              element={
                <ProtectedRoute role="admin">
                  <AddSupplier />
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit-supplier/:id"
              element={
                <ProtectedRoute role="admin">
                  <EditSupplier />
                </ProtectedRoute>
              }
            />

            {/* Default redirect to dashboard */}
            <Route
              path="*"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </div>
    </div>
  );
}