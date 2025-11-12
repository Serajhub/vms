// import React from "react";
// import {
//   Box,
//   List,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Divider,
//   Button,
//   Typography,
// } from "@mui/material";
// import {
//   Dashboard,
//   Description,
//   FileCopy,
//   TrendingUp,
//   Download,
//   BarChart,
//   Settings,
//   Logout,
//   Help,
// } from "@mui/icons-material";
// import { useNavigate, useLocation } from "react-router-dom";

// export default function Sidebar() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const menuItems = [
//     { text: "Dashboard", icon: <Dashboard />, path: "/" },
//     { text: "Tender Management", icon: <Description />, path: "/tenders" },
//     { text: "Invoice Generation", icon: <FileCopy />, path: "/invoices" },
//     { text: "Track Invoice/Payment", icon: <TrendingUp />, path: "/track" },
//     { text: "Download Invoice", icon: <Download />, path: "/download" },
//     { text: "Reports & Analytics", icon: <BarChart />, path: "/reports" },
//     { text: "Settings", icon: <Settings />, path: "/settings" },
//   ];

//   return (
//     <Box
//       sx={{
//         width: 240,
//         backgroundColor: "#F1F5F9",
//         height: "100vh",
//         display: "flex",
//         flexDirection: "column",
//         borderRight: "1px solid #E2E8F0",
//       }}
//     >
//       <List>
//         {menuItems.map((item) => (
//           <ListItemButton
//             key={item.text}
//             onClick={() => navigate(item.path)}
//             sx={{
//               backgroundColor:
//                 location.pathname === item.path ? "#2563EB" : "transparent",
//               color:
//                 location.pathname === item.path ? "white" : "#1E293B",
//               borderRadius: "8px",
//               mx: 1,
//               my: 0.5,
//               "&:hover": {
//                 backgroundColor:
//                   location.pathname === item.path
//                     ? "#2563EB"
//                     : "rgba(37,99,235,0.1)",
//               },
//             }}
//           >
//             <ListItemIcon
//               sx={{
//                 color:
//                   location.pathname === item.path ? "white" : "#475569",
//                 minWidth: 36,
//               }}
//             >
//               {item.icon}
//             </ListItemIcon>
//             <ListItemText primary={item.text} />
//           </ListItemButton>
//         ))}
//       </List>

//       <Divider sx={{ my: 1 }} />

//       <Box sx={{ mt: "auto", p: 2 }}>
//         <Button
//           fullWidth
//           startIcon={<Help />}
//           variant="outlined"
//           sx={{
//             color: "#2563EB",
//             borderColor: "#2563EB",
//             textTransform: "none",
//           }}
//         >
//           Contact Support
//         </Button>

//         <Button
//           fullWidth
//           startIcon={<Logout />}
//           variant="text"
//           sx={{
//             mt: 1,
//             color: "#DC2626",
//             textTransform: "none",
//           }}
//         >
//           Logout
//         </Button>
//       </Box>
//     </Box>
//   );
// }
