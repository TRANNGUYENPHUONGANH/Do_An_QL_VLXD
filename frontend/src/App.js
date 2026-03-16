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
import ImportApprove from "./pages/admin/ImportApprove";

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
import WarehouseSalary from "./pages/warehouse/WarehouseSalary";
import ImportHistory from "./pages/warehouse/ImportHistory";

// Accountant
import AccountantDashboard from "./pages/accountant/AccountantDashboard";
import InvoicePage from "./pages/accountant/InvoicePage";
import AccountantInvoices from "./pages/accountant/AccountantInvoices";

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
import SystemLog from "./pages/SystemLog";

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
        <Route
          path="/admin/imports"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <ImportApprove />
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
        <Route
          path="/warehouse/import-create"
          element={
            <ProtectedRoute allowedRoles={["warehouse"]}>
              <ImportCreate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/warehouse/salary"
          element={
            <ProtectedRoute allowedRoles={["warehouse"]}>
              <WarehouseSalary />
            </ProtectedRoute>
          }
        />
        <Route
          path="/warehouse/attendance"
          element={
            <ProtectedRoute allowedRoles={["warehouse"]}>
              <StaffAttendance />
            </ProtectedRoute>
          }
        />
        <Route path="/warehouse/import-history" element={<ImportHistory />} />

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
        <Route path="/accountant/reports" element={<Reports />} />
        <Route path="/accountant/invoices" element={<AccountantInvoices />} />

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
            <ProtectedRoute allowedRoles={["admin", "staff"]}>
              <CustomerManagement />
            </ProtectedRoute>
          }
        />

        <Route
          path="/inventory"
          element={
            <ProtectedRoute allowedRoles={["admin", "staff", "warehouse"]}>
              <InventoryPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/attendance"
          element={
            <ProtectedRoute allowedRoles={["admin", "accountant"]}>
              <AttendancePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/salary"
          element={
            <ProtectedRoute allowedRoles={["admin", "accountant"]}>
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
            <ProtectedRoute allowedRoles={["admin"]}>
              <SupplierPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/imports"
          element={
            <ProtectedRoute allowedRoles={["admin", "warehouse"]}>
              <ImportPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/system-logs"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <SystemLog />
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
