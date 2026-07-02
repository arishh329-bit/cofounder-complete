import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Users, MessageCircle, Shield } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-dark text-light relative overflow-hidden">
      {/* Video Background */}
   <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover brightness-150 contrast-125 saturate-125"
      >
        <source src="/videos/bg.mp4" type="video/mp4" />
      </video>
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark/90 via-dark/85 to-dark/90" />

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="flex justify-between items-center px-6 md:px-12 py-6 backdrop-blur-sm border-b border-white/10">
          <div className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            CoFounder
          </div>
          <div className="flex gap-4">
            <Link
              to="/login"
              className="px-6 py-2 rounded-lg border border-primary/50 hover:border-primary transition hover:bg-primary/10"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="px-6 py-2 rounded-lg bg-primary hover:bg-primary/90 transition"
            >
              Sign Up
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Find Your Perfect <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Co-Founder</span>
            </h1>
            <p className="text-lg md:text-xl text-light/70 max-w-2xl mx-auto mb-8">
              Connect with talented entrepreneurs, build meaningful relationships, and launch your startup together. Advanced matching powered by AI.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/register"
                className="px-8 py-3 bg-gradient-to-r from-primary to-accent rounded-lg font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-primary/50 transition transform hover:scale-105"
              >
                Get Started <ArrowRight size={20} />
              </Link>
              <Link
                to="/login"
                className="px-8 py-3 border border-primary/50 rounded-lg font-semibold hover:bg-primary/10 transition"
              >
                Already have an account?
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
          >
            <div className="p-6 rounded-2xl backdrop-blur-xl border border-white/10 bg-white/5">
              <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
              <p className="text-light/60">Active Founders</p>
            </div>
            <div className="p-6 rounded-2xl backdrop-blur-xl border border-white/10 bg-white/5">
              <div className="text-3xl font-bold text-accent mb-2">5,000+</div>
              <p className="text-light/60">Successful Matches</p>
            </div>
            <div className="p-6 rounded-2xl backdrop-blur-xl border border-white/10 bg-white/5">
              <div className="text-3xl font-bold text-secondary mb-2">$500M+</div>
              <p className="text-light/60">Funding Raised</p>
            </div>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-24"
          >
            <Feature
              icon={<Zap size={28} />}
              title="AI-Powered Matching"
              description="Our advanced algorithm matches you with founders based on vision, skills, and values"
            />
            <Feature
              icon={<Users size={28} />}
              title="Community Driven"
              description="Join a community of passionate entrepreneurs ready to build the next unicorn"
            />
            <Feature
              icon={<MessageCircle size={28} />}
              title="Real-time Communication"
              description="Connect instantly with matched co-founders through secure messaging"
            />
            <Feature
              icon={<Shield size={28} />}
              title="Verified & Safe"
              description="All profiles are verified to ensure quality and safety for all members"
            />
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-32 border-t border-white/10 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto px-6 md:px-12 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold mb-4">CoFounder</h3>
                <p className="text-light/60 text-sm">Find your perfect co-founder and build something amazing</p>
              </div>
              <div>
                <h3 className="font-bold mb-4">Product</h3>
                <ul className="text-light/60 text-sm space-y-2">
                  <li>Features</li>
                  <li>Pricing</li>
                  <li>Security</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">Company</h3>
                <ul className="text-light/60 text-sm space-y-2">
                  <li>About</li>
                  <li>Blog</li>
                  <li>Contact</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-4">Legal</h3>
                <ul className="text-light/60 text-sm space-y-2">
                  <li>Privacy</li>
                  <li>Terms</li>
                  <li>Cookies</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/10 pt-8 text-center text-light/60">
              <p>&copy; 2024 CoFounder. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Feature({ icon, title, description }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="p-6 rounded-2xl backdrop-blur-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
    >
      <div className="text-primary mb-4">{icon}</div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-light/60">{description}</p>
    </motion.div>
  )
}
