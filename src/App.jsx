import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import VendorDashboard from "./pages/VendorDashboard";
import DDODashboard from "./pages/DDODashboard";
import AdminDashboard from "./pages/AdminDashboard";
import { useAuth } from "./context/AuthContext";
import Header from "./components/Header";
import Footer from "./components/Footer";

function PrivateRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route
        path="/vendor/dashboard"
        element={
          <PrivateRoute role="vendor">
            <VendorDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/ddo/dashboard"
        element={
          <PrivateRoute role="ddo">
            <DDODashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <PrivateRoute role="admin">
            <AdminDashboard />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}
// import React from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";

// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import ForgotPassword from "./pages/ForgotPassword";
// import VendorDashboard from "./pages/VendorDashboard";
// import DDODashboard from "./pages/DDODashboard";
// import AdminDashboard from "./pages/AdminDashboard";
// import Dashboard from "./pages/Dashboard";
// import TenderManagement from "./pages/TenderManagement";

// import { useAuth } from "./context/AuthContext";
// import Header from "./components/Header";
// import Sidebar from "./components/Sidebar";
// import Footer from "./components/Footer";
// import Box from "@mui/material/Box";

// function PrivateRoute({ children, role }) {
//   const { user } = useAuth();
//   if (!user) return <Navigate to="/login" replace />;
//   if (role && user.role !== role) return <Navigate to="/login" replace />;
//   return children;
// }

// export default function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Public routes */}
//         <Route path="/" element={<Navigate to="/login" />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />

//         {/* Vendor Dashboard (Authenticated layout) */}
//         <Route
//           path="/vendor/*"
//           element={
//             <PrivateRoute role="vendor">
//               <Box
//                 sx={{
//                   display: "flex",
//                   height: "100vh",
//                   backgroundColor: "#F9FAFB",
//                 }}
//               >
//                 <Sidebar />
//                 <Box
//                   sx={{
//                     flexGrow: 1,
//                     display: "flex",
//                     flexDirection: "column",
//                   }}
//                 >
//                   <Header />
//                   <Box sx={{ flexGrow: 1, p: 3, overflowY: "auto" }}>
//                     <Routes>
//                       <Route path="dashboard" element={<VendorDashboard />} />
//                       <Route path="overview" element={<Dashboard />} />
//                       <Route path="tenders" element={<TenderManagement />} />
//                     </Routes>
//                   </Box>
//                   <Footer />
//                 </Box>
//               </Box>
//             </PrivateRoute>
//           }
//         />

//         {/* DDO Dashboard */}
//         <Route
//           path="/ddo/dashboard"
//           element={
//             <PrivateRoute role="ddo">
//               <DDODashboard />
//             </PrivateRoute>
//           }
//         />

//         {/* Admin Dashboard */}
//         <Route
//           path="/admin/dashboard"
//           element={
//             <PrivateRoute role="admin">
//               <AdminDashboard />
//             </PrivateRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }
