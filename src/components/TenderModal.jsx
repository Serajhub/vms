// import React, { useState } from "react";
// import {
//   Modal,
//   Box,
//   Typography,
//   TextField,
//   Button,
// } from "@mui/material";

// export default function TenderModal({ open, onClose, tender }) {
//   const [bidAmount, setBidAmount] = useState("");
//   const [remarks, setRemarks] = useState("");

//   if (!tender) return null;

//   return (
//     <Modal open={open} onClose={onClose}>
//       <Box
//         sx={{
//           position: "absolute",
//           top: "50%",
//           left: "50%",
//           transform: "translate(-50%, -50%)",
//           bgcolor: "white",
//           borderRadius: 2,
//           p: 4,
//           boxShadow: 24,
//           width: 400,
//         }}
//       >
//         <Typography variant="h6" mb={2}>
//           Apply for Tender
//         </Typography>

//         <TextField
//           label="Tender ID"
//           fullWidth
//           value={tender.id}
//           disabled
//           sx={{ mb: 2 }}
//         />
//         <TextField
//           label="Vendor ID"
//           fullWidth
//           value="VN-2024-001"
//           disabled
//           sx={{ mb: 2 }}
//         />
//         <TextField
//           label="Bid Amount"
//           type="number"
//           fullWidth
//           value={bidAmount}
//           onChange={(e) => setBidAmount(e.target.value)}
//           sx={{ mb: 2 }}
//         />
//         <Button variant="contained" component="label" sx={{ mb: 2 }}>
//           Upload Proposal
//           <input type="file" hidden />
//         </Button>
//         <TextField
//           label="Remarks"
//           multiline
//           rows={2}
//           fullWidth
//           value={remarks}
//           onChange={(e) => setRemarks(e.target.value)}
//           sx={{ mb: 3 }}
//         />

//         <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
//           <Button onClick={onClose} color="inherit">
//             Cancel
//           </Button>
//           <Button variant="contained" color="primary">
//             Submit
//           </Button>
//         </Box>
//       </Box>
//     </Modal>
//   );
// }
