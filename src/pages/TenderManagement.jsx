// import React, { useState } from "react";
// import {
//   Box,
//   Typography,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   Button,
// } from "@mui/material";
// import TenderModal from "../components/TenderModal";

// export default function TenderManagement() {
//   const [open, setOpen] = useState(false);
//   const [selectedTender, setSelectedTender] = useState(null);

//   const tenders = [
//     {
//       id: "TND101",
//       desc: "Supply of Laptops",
//       dept: "IT Dept",
//       date: "20-Nov-2025",
//       amount: "₹2,00,000",
//       status: "Open",
//     },
//     {
//       id: "TND102",
//       desc: "Printing Work",
//       dept: "Education",
//       date: "15-Nov-2025",
//       amount: "₹50,000",
//       status: "Applied",
//     },
//     {
//       id: "TND103",
//       desc: "Vehicle Supply",
//       dept: "Transport",
//       date: "10-Nov-2025",
//       amount: "₹3,00,000",
//       status: "Closed",
//     },
//   ];

//   const handleApply = (tender) => {
//     setSelectedTender(tender);
//     setOpen(true);
//   };

//   return (
//     <Box>
//       <Typography variant="h5" fontWeight={600} mb={2}>
//         Tender Management
//       </Typography>

//       <Table>
//         <TableHead>
//           <TableRow>
//             <TableCell>Tender ID</TableCell>
//             <TableCell>Description</TableCell>
//             <TableCell>Department</TableCell>
//             <TableCell>Last Date to Apply</TableCell>
//             <TableCell>Amount</TableCell>
//             <TableCell>Status</TableCell>
//             <TableCell>Action</TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {tenders.map((t) => (
//             <TableRow key={t.id}>
//               <TableCell>{t.id}</TableCell>
//               <TableCell>{t.desc}</TableCell>
//               <TableCell>{t.dept}</TableCell>
//               <TableCell>{t.date}</TableCell>
//               <TableCell>{t.amount}</TableCell>
//               <TableCell>{t.status}</TableCell>
//               <TableCell>
//                 {t.status === "Open" ? (
//                   <Button
//                     variant="contained"
//                     color="primary"
//                     size="small"
//                     onClick={() => handleApply(t)}
//                   >
//                     Apply Now
//                   </Button>
//                 ) : t.status === "Applied" ? (
//                   <Button variant="outlined" size="small">
//                     Edit Bid
//                   </Button>
//                 ) : (
//                   <Button variant="contained" disabled size="small">
//                     Closed
//                   </Button>
//                 )}
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>

//       <TenderModal
//         open={open}
//         onClose={() => setOpen(false)}
//         tender={selectedTender}
//       />
//     </Box>
//   );
// }
