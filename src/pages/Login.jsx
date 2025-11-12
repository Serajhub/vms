import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Link,
  IconButton,
  InputAdornment,
  Alert,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PublicLayout from "../components/PublicLayout";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [role, setRole] = useState("vendor");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null);

  // 🧠 Mock Users
  const mockUsers = {
    vendor: { email: "vendor@ifmis.com", password: "123456", name: "M/s Demo Vendor" },
    ddo: { email: "ddo@ifmis.com", password: "123456", name: "Finance DDO Office" },
    admin: { email: "admin@ifmis.com", password: "123456", name: "System Administrator" },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = mockUsers[role];
    if (email === user.email && password === user.password) {
      login({ ...user, role, token: "mock-token" });
      navigate(`/${role}/dashboard`);
    } else {
      setError("Invalid email or password for the selected role.");
    }
  };

  return (
    <PublicLayout>
      {/* ✅ Centered Login Box */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "calc(100vh - 140px)", // Adjust for header+footer
          px: 2,
          backgroundColor: "#F9FAFB",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            width: "100%",
            maxWidth: 420,
            p: { xs: 3, sm: 5 },
            borderRadius: 3,
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <Box component="form" onSubmit={handleSubmit}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
              Unified Login Portal
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, color: "text.secondary" }}>
              Login to continue to IFMIS Portal
            </Typography>

            {error && <Alert severity="error">{error}</Alert>}

            <TextField
              select
              label="Select Role"
              fullWidth
              value={role}
              onChange={(e) => setRole(e.target.value)}
              sx={{ mb: 2 }}
            >
              <MenuItem value="vendor">Vendor</MenuItem>
              <MenuItem value="ddo">DDO</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
            </TextField>

            <TextField
              label="Email"
              placeholder="Enter your registered email"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mb: 2 }}
            />

            <TextField
              label="Password"
              placeholder="Enter your password"
              fullWidth
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ mb: 2 }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button type="submit" variant="contained" fullWidth sx={{ py: 1.3 }}>
              Login
            </Button>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: 2,
              }}
            >
              <Link href="/forgot-password" variant="body2">
                Forgot Password?
              </Link>
              {role === "vendor" && (
                <Link href="/register" variant="body2">
                  Create Account
                </Link>
              )}
            </Box>

            <Typography
              variant="caption"
              sx={{
                display: "block",
                mt: 3,
                color: "text.secondary",
                textAlign: "center",
              }}
            >
              For assistance, contact <b>support@ifmis.gov.in</b>
            </Typography>

            <Box
              sx={{
                mt: 3,
                p: 2,
                bgcolor: "#EFF6FF",
                borderRadius: 1,
                textAlign: "center",
              }}
            >
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, color: "#1E40AF" }}
              >
                Mock Logins (for testing)
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "#1E3A8A", mt: 0.5 }}
              >
                Vendor → vendor@ifmis.com / 123456
                <br />
                DDO → ddo@ifmis.com / 123456
                <br />
                Admin → admin@ifmis.com / 123456
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Box>
    </PublicLayout>
  );
}
