import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Parts from './pages/Parts'
import StockIn from './pages/StockIn'
import StockOut from './pages/StockOut'
import Navbar from './components/Navbar'

// Protected Route component
function ProtectedRoute({ children }) {
  const { currentUser, loading } = useAuth()
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }
  
  if (!currentUser) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

function AppContent() {
  const { currentUser } = useAuth()
  
  return (
    <div className="min-h-screen bg-gray-100">
      {currentUser && <Navbar />}
      <main className="p-4 md:p-6 lg:p-8">
         <Routes>
           <Route path="/login" element={currentUser ? <Navigate to="/" replace /> : <Login />} />
           <Route path="/signup" element={currentUser ? <Navigate to="/" replace /> : <Signup />} />
           <Route path="/" element={
             <ProtectedRoute>
               <Dashboard />
             </ProtectedRoute>
           } />
           <Route path="/parts" element={
             <ProtectedRoute>
               <Parts />
             </ProtectedRoute>
           } />
           <Route path="/stock-in" element={
             <ProtectedRoute>
               <StockIn />
             </ProtectedRoute>
           } />
           <Route path="/stock-out" element={
             <ProtectedRoute>
               <StockOut />
             </ProtectedRoute>
           } />
         </Routes>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  )
}