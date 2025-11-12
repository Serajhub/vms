import React, { useState, useRef, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  TextField,
  MenuItem,
  Button,
  Stepper,
  Step,
  StepLabel,
  Divider,
  Link,
} from "@mui/material";
import {
  Business,
  ContactMail,
  Lock,
  Description,
  CheckCircle,
  ArrowBack,
  ArrowForward,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const steps = [
  { label: "Basic Information", icon: <Business /> },
  { label: "Contact Details", icon: <ContactMail /> },
  { label: "Account Security", icon: <Lock /> },
  { label: "Documents", icon: <Description /> },
  { label: "Confirmation", icon: <CheckCircle /> },
];

export default function Register() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const svgRef = useRef(null);

  const [formData, setFormData] = useState({
    vendorName: "",
    businessType: "",
    registrationType: "",
    panNumber: "",
    gstNumber: "",
    email: "",
    mobile: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const AUTO_REDIRECT_MS = 5000;

  useEffect(() => {
    if (submitted) {
      const svg = svgRef.current;
      if (svg) svg.getBoundingClientRect();
      const t = setTimeout(() => {
        navigate("/", { replace: true });
      }, AUTO_REDIRECT_MS);
      return () => clearTimeout(t);
    }
  }, [submitted, navigate]);

  const handleChange = (e) => {
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));
  };

  const handleNext = () => {
    if (activeStep < steps.length - 1) setActiveStep((s) => s + 1);
  };

  const handleBack = () => {
    if (activeStep > 0) setActiveStep((s) => s - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => setSubmitted(true), 250);
  };

  // Step Content Renderer
  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <>
            <Typography variant="h6" fontWeight={600} mb={1}>
              Basic Information
            </Typography>
            <Typography color="text.secondary" mb={3}>
              Tell us about your business
            </Typography>

            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  label="Vendor Name *"
                  variant="outlined"
                  name="vendorName"
                  value={formData.vendorName}
                  onChange={handleChange}
                  InputProps={{
                    sx: {
                      borderRadius: "10px",
                      height: "48px",
                      backgroundColor: "#fff",
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12} md={3}>
                <TextField
                  select
                  fullWidth
                  label="Business Type *"
                  variant="outlined"
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  InputProps={{
                    sx: {
                      borderRadius: "10px",
                      height: "48px",
                      backgroundColor: "#fff",
                    },
                  }}
                >
                  <MenuItem value="Proprietorship">Proprietorship</MenuItem>
                  <MenuItem value="Partnership">Partnership</MenuItem>
                  <MenuItem value="Pvt. Ltd">Private Limited</MenuItem>
                  <MenuItem value="Govt Supplier">Government Supplier</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} md={3}>
                <TextField
                  select
                  fullWidth
                  label="Registration Type *"
                  variant="outlined"
                  name="registrationType"
                  value={formData.registrationType}
                  onChange={handleChange}
                  InputProps={{
                    sx: {
                      borderRadius: "10px",
                      height: "48px",
                      backgroundColor: "#fff",
                    },
                  }}
                >
                  <MenuItem value="Manufacturer">Manufacturer</MenuItem>
                  <MenuItem value="Supplier">Supplier</MenuItem>
                  <MenuItem value="Contractor">Contractor</MenuItem>
                  <MenuItem value="Service Provider">Service Provider</MenuItem>
                </TextField>
              </Grid>

              <Grid item xs={12} md={3}>
                <TextField
                  fullWidth
                  label="PAN Number *"
                  variant="outlined"
                  name="panNumber"
                  value={formData.panNumber}
                  onChange={handleChange}
                  InputProps={{
                    sx: {
                      borderRadius: "10px",
                      height: "48px",
                      backgroundColor: "#fff",
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12} md={3.5}>
                <TextField
                  fullWidth
                  label="GST Number (Optional)"
                  variant="outlined"
                  name="gstNumber"
                  value={formData.gstNumber}
                  onChange={handleChange}
                  InputProps={{
                    sx: {
                      borderRadius: "10px",
                      height: "48px",
                      backgroundColor: "#fff",
                    },
                  }}
                />
              </Grid>
            </Grid>
          </>
        );

      case 1:
        return (
          <>
            <Typography variant="h6" fontWeight={600} mb={1}>
              Contact Details
            </Typography>
            <Typography color="text.secondary" mb={3}>
              How can we contact you?
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email Address *"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Mobile Number *"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Address *"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  multiline
                  rows={2}
                />
              </Grid>
            </Grid>
          </>
        );

      case 2:
        return (
          <>
            <Typography variant="h6" fontWeight={600} mb={1}>
              Account Security
            </Typography>
            <Typography color="text.secondary" mb={3}>
              Secure your account with a strong password
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="password"
                  label="Create Password *"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="password"
                  label="Confirm Password *"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>
          </>
        );

      case 3:
        return (
          <>
            <Typography variant="h6" fontWeight={600} mb={1}>
              Upload Documents
            </Typography>
            <Typography color="text.secondary" mb={3}>
              Upload documents (PDF / JPG). Max size 2MB.
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <Button variant="contained" component="label" fullWidth>
                  Upload PAN
                  <input type="file" accept=".pdf,.jpg,.jpeg" hidden />
                </Button>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Button variant="contained" component="label" fullWidth>
                  Upload GST
                  <input type="file" accept=".pdf,.jpg,.jpeg" hidden />
                </Button>
              </Grid>
              <Grid item xs={12} sm={4}>
                <Button variant="contained" component="label" fullWidth>
                  Upload Bank Proof
                  <input type="file" accept=".pdf,.jpg,.jpeg" hidden />
                </Button>
              </Grid>
            </Grid>
          </>
        );

      case 4:
        return (
          <>
            <Typography variant="h6" fontWeight={600} mb={1}>
              Confirmation
            </Typography>
            <Typography color="text.secondary" mb={2}>
              Review and confirm your details before submitting.
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Button
                fullWidth
                variant="contained"
                color="primary"
                onClick={handleSubmit}
              >
                Submit Registration
              </Button>
            </Box>
          </>
        );

      default:
        return null;
    }
  };

  // Success Animation
  const SuccessAnimation = () => (
    <Box
      sx={{
        width: "100%",
        minHeight: "60vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 2,
        py: 6,
      }}
    >
      <svg
        ref={svgRef}
        width="160"
        height="160"
        viewBox="0 0 120 120"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block" }}
      >
        <defs>
          <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r="48"
          fill="none"
          stroke="rgba(16,185,129,0.12)"
          strokeWidth="12"
        />
        <circle
          cx="60"
          cy="60"
          r="48"
          fill="none"
          stroke="url(#g1)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="302"
          strokeDashoffset={submitted ? 0 : 302}
          style={{
            transition: "stroke-dashoffset 900ms ease-out, transform 900ms",
            transformOrigin: "50% 50%",
            transform: submitted ? "scale(1)" : "scale(0.98)",
          }}
        />
        <polyline
          points="40,62 54,76 82,46"
          fill="none"
          stroke="#fff"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: 120,
            strokeDashoffset: submitted ? 0 : 120,
            transition: "stroke-dashoffset 600ms 400ms ease-out",
          }}
        />
      </svg>

      <Typography variant="h6" fontWeight={700}>
        Registration Submitted
      </Typography>
      <Typography color="text.secondary" textAlign="center" sx={{ maxWidth: 440 }}>
        Your application has been received and is pending DDO approval.
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
        <Button variant="contained" onClick={() => navigate("/", { replace: true })}>
          Go to Login
        </Button>
        <Button
          variant="outlined"
          onClick={() => {
            setSubmitted(false);
            setActiveStep(0);
          }}
        >
          Register Another
        </Button>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Header */}
      <AppBar position="fixed" sx={{ backgroundColor: "#1976d2" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Box display="flex" alignItems="center" gap={1}>
            <img
              src="/ifmis-logo.png"
              alt="IFMIS Logo"
              width={36}
              height={36}
              style={{ borderRadius: "8px" }}
            />
            <Typography variant="h6" fontWeight={600}>
              IFMIS NextGen Portal
            </Typography>
          </Box>
          <Typography variant="body2" color="inherit">
            Unified Financial Management System
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Body */}
      <Box
        sx={{
          bgcolor: "#f4f6f8",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          py: 10,
          px: 3,
        }}
      >
        <Card
          sx={{
            width: "100%",
            maxWidth: 900,
            borderRadius: 3,
            boxShadow: 6,
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              bgcolor: "#1976d2",
              color: "white",
              py: 3,
              textAlign: "center",
              px: 3,
            }}
          >
            <Typography variant="h5" fontWeight={700}>
              Vendor Registration Form
            </Typography>
            <Typography variant="body2" color="rgba(255,255,255,0.95)">
              Please fill in all required fields to complete your registration
            </Typography>
          </Box>

          <Box sx={{ px: { xs: 2, md: 4 }, py: 3 }}>
            <Stepper activeStep={activeStep} alternativeLabel>
              {steps.map((s, i) => (
                <Step key={i}>
                  <StepLabel icon={s.icon}>{s.label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>

          <Divider />

          {submitted ? (
            <CardContent>{SuccessAnimation()}</CardContent>
          ) : (
            <CardContent sx={{ px: { xs: 2, md: 5 }, pb: 6 }}>
              <form>{renderStepContent(activeStep)}</form>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 4,
                  gap: 2,
                  flexWrap: "wrap",
                }}
              >
                <Button
                  startIcon={<ArrowBack />}
                  disabled={activeStep === 0}
                  onClick={handleBack}
                >
                  Back
                </Button>

                <Box sx={{ display: "flex", gap: 2, marginLeft: "auto" }}>
                  {activeStep < steps.length - 1 ? (
                    <Button
                      variant="contained"
                      endIcon={<ArrowForward />}
                      onClick={handleNext}
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleSubmit}
                    >
                      Submit Registration
                    </Button>
                  )}
                </Box>
              </Box>

              <Typography
                textAlign="center"
                mt={3}
                color="text.secondary"
                variant="body2"
              >
                Already have an account?{" "}
                <Link href="/" underline="none" color="#1976d2">
                  Login here
                </Link>
              </Typography>
            </CardContent>
          )}
        </Card>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          bgcolor: "#1976d2",
          color: "#fff",
          textAlign: "center",
          py: 2,
          mt: "auto",
        }}
      >
        <Typography variant="body2">
          © 2025 IFMIS NextGen. All rights reserved.
        </Typography>
        <Box sx={{ mt: 1 }}>
          <Link href="#" color="#fff" underline="hover" sx={{ mx: 1 }}>
            Privacy Policy
          </Link>
          |
          <Link href="#" color="#fff" underline="hover" sx={{ mx: 1 }}>
            Terms of Use
          </Link>
          |
          <Link href="#" color="#fff" underline="hover" sx={{ mx: 1 }}>
            Contact Us
          </Link>
        </Box>
      </Box>
    </>
  );
}
