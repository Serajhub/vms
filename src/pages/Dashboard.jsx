// import React from "react";
// import {
//   Box,
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   Button,
// } from "@mui/material";

// export default function Dashboard() {
//   return (
//     <Box>
//       <Typography variant="h5" fontWeight={600} mb={2}>
//         Dashboard Overview
//       </Typography>
//       <Typography color="text.secondary" mb={3}>
//         Welcome back, John! Here’s your vendor activity summary.
//       </Typography>

//       <Grid container spacing={2} mb={3}>
//         {[
//           { title: "Active Tenders", value: 24, desc: "8 closing this week" },
//           { title: "Pending Invoices", value: 12, desc: "Awaiting approval" },
//           { title: "Total Payments", value: "$45,280", desc: "This month" },
//           { title: "Success Rate", value: "87%", desc: "Tender approval rate" },
//         ].map((card, i) => (
//           <Grid item xs={12} sm={6} md={3} key={i}>
//             <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
//               <CardContent>
//                 <Typography fontWeight={600}>{card.title}</Typography>
//                 <Typography variant="h4" mt={1} mb={0.5}>
//                   {card.value}
//                 </Typography>
//                 <Typography color="text.secondary" variant="body2">
//                   {card.desc}
//                 </Typography>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>

//       <Card sx={{ borderRadius: 3, p: 3 }}>
//         <Typography fontWeight={600} mb={2}>
//           Quick Actions
//         </Typography>
//         <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
//           {[
//             "Apply for Tender",
//             "Create Invoice",
//             "Track Payment",
//             "Download Reports",
//           ].map((action) => (
//             <Button
//               key={action}
//               variant="contained"
//               sx={{ borderRadius: 2, textTransform: "none" }}
//             >
//               {action}
//             </Button>
//           ))}
//         </Box>
//       </Card>
//     </Box>
//   );
// }
