import React, { useState, useContext } from 'react'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'
import IconButton from '@mui/material/IconButton'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import Button from '@mui/material/Button'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Link from '@mui/material/Link'
import Stack from '@mui/material/Stack'
import Divider from '@mui/material/Divider'
import { loginService } from '../services/auth'
import { AuthContext } from '../context/AuthContext'

// ✅ The function component must wrap all hooks and return JSX
export default function LoginCard() {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const auth = useContext(AuthContext)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    if (!identifier) return setError('Please enter email or Vendor ID')
    if (!password) return setError('Please enter password')
    try {
      setLoading(true)
      const res = await loginService({ identifier, password })
      // call auth.login to persist token and redirect
      auth.login({ token: res.token, vendorId: res.vendorId, remember })
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card sx={{ borderRadius: 3, boxShadow: '0 6px 18px rgba(0,0,0,0.08)' }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={1} mb={2}>
          <Typography variant="h5">Vendor Login</Typography>
          <Typography variant="body2" color="text.secondary">
            Sign in to access your vendor dashboard
          </Typography>
        </Stack>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Email / Vendor ID"
              placeholder="Enter your registered email or Vendor ID"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              size="small"
              fullWidth
              InputProps={{ sx: { height: 48 } }}
            />

            <TextField
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              size="small"
              type={showPassword ? 'text' : 'password'}
              fullWidth
              InputProps={{
                sx: { height: 48 },
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={() => setShowPassword((s) => !s)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <FormControlLabel
                control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} />}
                label="Remember Me"
              />
              <Link href="/forgot" variant="body2">
                Forgot Password?
              </Link>
            </Stack>

            {error && (
              <Typography color="error" variant="body2">
                {error}
              </Typography>
            )}

            <Button
              variant="contained"
              size="large"
              type="submit"
              fullWidth
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Login'}
            </Button>

            <Divider />

            <Stack direction="row" alignItems="center" justifyContent="center" spacing={1}>
              <Typography variant="body2">Don’t have an account?</Typography>
              <Link href="/register" variant="body2">
                Register as Vendor
              </Link>
            </Stack>

            <Stack direction="row" justifyContent="center" mt={1}>
              <Typography variant="caption" color="text.secondary">
                © 2025 IFMIS Vendor Portal — All Rights Reserved. Version 1.0.2
              </Typography>
            </Stack>
          </Stack>
        </form>
      </CardContent>
    </Card>
  )
}
