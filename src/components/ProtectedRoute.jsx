import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

// ✅ This component protects pages that require login
export default function ProtectedRoute({ children }) {
  const { token } = useContext(AuthContext)

  // If user is not logged in, redirect to Login Page
  if (!token) {
    return <Navigate to="/" replace />
  }

  // If logged in, render the protected content
  return children
}
