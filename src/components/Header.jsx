import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  MenuItem,
  Select,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function Header() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [lang, setLang] = React.useState("en");

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "#1E293B",
        boxShadow: "none",
        px: { xs: 2, sm: 4 },
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexDirection: isMobile ? "column" : "row",
          py: isMobile ? 1 : 0,
        }}
      >
        {/* Left Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <img
            src="/ifmis-logo.png"
            alt="IFMIS Logo"
            style={{ width: 48, height: 48, borderRadius: "50%" }}
          />
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, color: "#FFFFFF" }}
          >
            IFMIS NextGen Portal
          </Typography>
        </Box>

        {/* Right Section */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mt: isMobile ? 1 : 0,
          }}
        >
          <Select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            variant="outlined"
            size="small"
            sx={{
              color: "#fff",
              borderColor: "#fff",
              ".MuiOutlinedInput-notchedOutline": { borderColor: "white" },
              "& .MuiSvgIcon-root": { color: "white" },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: "#93C5FD",
              },
            }}
          >
            <MenuItem value="en">English</MenuItem>
            <MenuItem value="hi">हिंदी</MenuItem>
          </Select>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
