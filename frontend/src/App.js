import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";

// Staff
import StaffDashboard from "./pages/staff/StaffDashboard";
import CreateOrder from "./pages/staff/CreateOrder";
import MyOrders from "./pages/staff/MyOrders";
import StaffProductView from "./pages/staff/StaffProductView";
import StaffReport from "./pages/staff/StaffReport";
import StaffAttendance from "./pages/staff/StaffAttendance";

// Warehouse
import WarehouseDashboard from "./pages/warehouse/WarehouseDashboard";
import WarehouseMaterials from "./pages/warehouse/WarehouseMaterials";
import ImportCreate from "./pages/warehouse/ImportCreate";

// Accountant
import AccountantDashboard from "./pages/accountant/AccountantDashboard";
import InvoicePage from "./pages/accountant/InvoicePage";

// Other pages
import UserManagement from "./pages/UserManagement";
import ProductManagement from "./pages/ProductManagement";
import Orders from "./pages/Orders";
import Reports from "./pages/Reports";
import CustomerManagement from "./pages/CustomerManagement";
import SupplierPage from "./pages/SupplierPage";
import ImportPage from "./pages/ImportPage";
import AttendancePage from "./pages/AttendancePage";
import SalaryPage from "./pages/SalaryPage";
import InventoryPage from "./pages/InventoryPage";
import PersonalReport from "./pages/PersonalReport";

function App() {
  return (
    <Router>
      <Routes>
        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* ================= ADMIN ================= */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================= STAFF ================= */}
        <Route
          path="/staff"
          element={
            <ProtectedRoute allowedRoles={["staff"]}>
              <StaffDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/staff/orders"
          element={
            <ProtectedRoute allowedRoles={["staff"]}>
              <MyOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/staff/orders/create"
          element={
            <ProtectedRoute allowedRoles={["staff"]}>
              <CreateOrder />
            </ProtectedRoute>
          }
        />
        <Route path="/staff/products" element={<StaffProductView />} />
        <Route path="/staff/report" element={<StaffReport />} />
        <Route path="/staff/attendance" element={<StaffAttendance />} />

        {/* ================= WAREHOUSE ================= */}
        <Route
          path="/warehouse"
          element={
            <ProtectedRoute allowedRoles={["warehouse"]}>
              <WarehouseDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/warehouse/materials"
          element={
            <ProtectedRoute allowedRoles={["warehouse"]}>
              <WarehouseMaterials />
            </ProtectedRoute>
          }
        />

        {/* ================= ACCOUNTANT ================= */}
        <Route
          path="/accountant"
          element={
            <ProtectedRoute allowedRoles={["accountant"]}>
              <AccountantDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/accountant/invoices"
          element={
            <ProtectedRoute allowedRoles={["accountant", "admin"]}>
              <InvoicePage />
            </ProtectedRoute>
          }
        />

        {/* ================= CHỨC NĂNG CHUNG ================= */}

        <Route
          path="/users"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <UserManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <ProductManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <Orders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <ProtectedRoute>
              <Reports />
            </ProtectedRoute>
          }
        />

        <Route
          path="/customers"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <CustomerManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inventory"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <InventoryPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/attendance"
          element={
            <ProtectedRoute allowedRoles={["staff"]}>
              <AttendancePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/salary"
          element={
            <ProtectedRoute>
              <SalaryPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/reports/personal"
          element={
            <ProtectedRoute>
              <PersonalReport />
            </ProtectedRoute>
          }
        />

        <Route
          path="/suppliers"
          element={
            <ProtectedRoute>
              <SupplierPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/imports"
          element={
            <ProtectedRoute>
              <ImportPage />
            </ProtectedRoute>
          }
        />

        {/* ROOT → LOGIN */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* 404 */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
