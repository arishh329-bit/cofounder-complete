import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuthStore } from '../context/store'
import { Mail, Lock, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'
export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const { login, signInWithGoogle, loading } = useAuthStore()
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email || !password) {
      toast.error('Please fill all fields')
      return
    }

    try {
      const { error } = await login(email, password)
      if (error) {
        toast.error(error.message || 'Login failed')
        return
      }
      toast.success('Logged in successfully!')
      navigate('/dashboard')
    } catch (err) {
      toast.error('An error occurred')
    }
  }

  return (
    <div className="min-h-screen bg-dark text-light relative overflow-hidden">
      {/* Video Background */}
   <video
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
  className="absolute inset-0 w-full h-full object-cover opacity-20"
>
  <source src="/videos/bg.mp4" type="video/mp4" />
</video>
      <div className="absolute inset-0 bg-gradient-to-br from-dark/95 via-dark/90 to-dark/95" />

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Back Button */}
          <Link to="/" className="flex items-center gap-2 text-light/60 hover:text-light mb-8 transition">
            <ArrowLeft size={20} />
            Back to Home
          </Link>

          {/* Card */}
          <div className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-3xl p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
              <p className="text-light/60">Sign in to your CoFounder account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 text-primary/50" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-primary transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 text-primary/50" size={20} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-primary transition"
                  />
                </div>
              </div>

              {/* Remember & Forgot */}
              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" className="w-4 h-4 rounded" />
                  Remember me
                </label>
                <a href="#" className="text-primary hover:text-primary/80">
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-accent py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/50 transition disabled:opacity-50"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </motion.button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-dark text-light/50">Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
<button
  onClick={async () => {
    console.log("Google button clicked")

    try {
      const result = await signInWithGoogle()
      console.log("RESULT:", result)
    } catch (err) {
      console.error("ERROR:", err)
    }
  }}
>
  Continue with Google
</button>

            {/* Sign Up Link */}
            <p className="text-center text-light/60 mt-6">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary hover:text-primary/80 font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
