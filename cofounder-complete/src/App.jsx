import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './context/store'
import toast, { Toaster } from 'react-hot-toast'
import ViewProfile from './pages/ViewProfile'
import FounderProfile from './pages/FounderProfile'
import MyPosts from './pages/MyPosts'
import Feed from './pages/Feed'
import { supabase } from './config/supabase'
import Connections from './pages/Connections'
// Pages
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProfileSetup from './pages/ProfileSetup'
import Browse from './pages/Browse'
import Matches from './pages/Matches'
import Chat from './pages/Chat'
import Settings from './pages/Settings'
import SubscriptionPlans from './pages/SubscriptionPlans'
import PaymentWall from './pages/PaymentWall'
import Loading from './components/Loading'
import CreatePost from './pages/CreatePost'
import Notifications from './pages/Notifications'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuthStore()

  if (loading) {
    return <Loading />
  }

  return user ? children : <Navigate to="/login" replace />
}

function PublicRoute({ children }) {
  const { user, loading } = useAuthStore()

  if (loading) {
    return <Loading />
  }

  return !user ? children : <Navigate to="/dashboard" replace />
}

function App() {
  const checkAuth = useAuthStore(state => state.checkAuth)

  useEffect(() => {
    checkAuth()
  }, [checkAuth])
  useEffect(() => {
  checkAuth()

  const {
    data: { subscription }
  } = supabase.auth.onAuthStateChange((event, session) => {
    console.log('AUTH EVENT:', event)
    console.log('SESSION:', session)

    useAuthStore.getState().setUser(session?.user || null)
  })

  return () => subscription.unsubscribe()
}, [])

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route 
          path="/login" 
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          } 
        />
        <Route 
          path="/register" 
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          } 
        />

        {/* Protected Routes */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile-setup" 
          element={
            <ProtectedRoute>
              <ProfileSetup />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/browse" 
          element={
            <ProtectedRoute>
              <Browse />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/matches" 
          element={
            <ProtectedRoute>
              <Matches />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/chat/:roomId" 
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/chat" 
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/settings" 
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/subscriptions" 
          element={
            <ProtectedRoute>
              <SubscriptionPlans />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/payment/:roomId" 
          element={
            <ProtectedRoute>
              <PaymentWall />
            </ProtectedRoute>
          } 
        />
        <Route
  path="/view-profile"
  element={
    <ProtectedRoute>
      <ViewProfile />
    </ProtectedRoute>
  }
/>
<Route
  path="/founder-profile/:userId"
  element={
    <ProtectedRoute>
      <FounderProfile />
    </ProtectedRoute>
  }
/>
<Route
  path="/my-posts"
  element={<MyPosts />}
/>
<Route
  path="/feed"
  element={
    <ProtectedRoute>
      <Feed />
    </ProtectedRoute>
  }
/>
<Route
  path="/connections"
  element={
    <ProtectedRoute>
      <Connections />
    </ProtectedRoute>
  }
/>

<Route
  path="/notifications"
  element={<Notifications />}
/>
<Route
  path="/feed/:userId"
  element={
    <ProtectedRoute>
      <Feed />
    </ProtectedRoute>
  }
/>

<Route
  path="/feed"
  element={
    <ProtectedRoute>
      <Feed />
    </ProtectedRoute>
  }
/>
<Route path="/create-post" element={<CreatePost />} />
        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App
