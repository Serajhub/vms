import React from "react";
import { Box, Typography, Link } from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        py: 2,
        px: 3,
        backgroundColor: "#F1F5F9",
        textAlign: "center",
        borderTop: "1px solid #E2E8F0",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © 2025 IFMIS Vendor Portal — All Rights Reserved. |{" "}
        <Link href="#" underline="hover">
          Contact Support
        </Link>{" "}
        | Version 1.0.2
      </Typography>
    </Box>
  );
}
