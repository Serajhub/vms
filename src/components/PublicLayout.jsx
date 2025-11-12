import React from "react";
import { Box } from "@mui/material";
import Header from "./Header";
import Footer from "./Footer";

export default function PublicLayout({ children }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#F9FAFB",
      }}
    >
      <Header />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          py: { xs: 4, md: 8 },
        }}
      >
        {children}
      </Box>
      <Footer />
    </Box>
  );
}
