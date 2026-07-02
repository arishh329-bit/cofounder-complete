import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  useAuthStore,
  useUserStore,
  useMatchingStore
} from '../context/store'

import {
  LogOut,
  Heart,
  MessageCircle,
  CreditCard,
  Search,
  LayoutDashboard,
  Users,
  Settings,
  UserCircle,
  PlusCircle,
  UserCheck
} from 'lucide-react'

import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  Bell
} from 'lucide-react'
import {
  notificationService
} from '../config/supabase'


export default function Dashboard() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
const [notifications,
  setNotifications] =
  useState([])

const [showNotifications,
  setShowNotifications] =
  useState(false)
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  const {
    userProfile,
    subscription,
    fetchUserProfile,
  } = useUserStore()

  const {
    connections,
    fetchConnections,
  } = useMatchingStore()


  const loadNotifications =
  async () => {

    const { data } =
      await notificationService
        .getNotifications(user.id)

    setNotifications(
      data || []
    )

}
  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
loadNotifications()
    fetchUserProfile(user.id)
    fetchConnections(user.id)
  }, [user, navigate, fetchUserProfile, fetchConnections])

  const handleLogout = async () => {
    try {
      const { error } = await logout()

      if (error) {
        toast.error('Logout failed')
        return
      }

      toast.success('Logged out')
      navigate('/')
    } catch {
      toast.error('Something went wrong')
    }
  }


  return (
    <div className="min-h-screen relative overflow-hidden text-white">

      {/* VIDEO */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover brightness-75"
      >
        <source src="/videos/bg.mp4" type="video/mp4" />
      </video>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-20 flex min-h-screen">

        {/* SIDEBAR */}
      <aside
  className={`fixed top-0 left-0 h-screen w-72 bg-black/90 backdrop-blur-md border-r border-white/10 z-50 transition-transform duration-300 lg:translate-x-0 ${
    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
  }`}
>

          <div className="p-6">
            <div className="flex justify-between items-center">
  <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">
    CoFounder
  </h1>

  <button
    onClick={() => setSidebarOpen(false)}
    className="text-xl lg:hidden"
  >
    ✕
  </button>
</div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">
            
            </h1>
          </div>

          <div className="px-4 space-y-3">

            <SidebarItem
              icon={<LayoutDashboard size={18} />}
              title="Dashboard"
              onClick={() => navigate('/dashboard')}
            />

            <SidebarItem
              icon={<Users size={18} />}
              title="Browse Founders"
             onClick={() => {
  navigate('/browse')
  setSidebarOpen(false)
}}
            />

            <SidebarItem
              icon={<Heart size={18} />}
              title="Matches"
              onClick={() => navigate('/matches')}
            />
            <SidebarItem
  icon={<UserCheck size={18} />}
  title="Connected People"
  onClick={() => {
    navigate('/connections')
    setSidebarOpen(false)
  }}
/>

            <SidebarItem
              icon={<MessageCircle size={18} />}
              title="Chat"
              onClick={() => navigate('/chat')}
            />

            <SidebarItem
              icon={<CreditCard size={18} />}
              title="Subscription"
              onClick={() => navigate('/subscription')}
            />
<SidebarItem
  icon={<PlusCircle size={18} />}
  title="Upload Post"
  onClick={() => {
    navigate('/create-post')
    setSidebarOpen(false)
  }}
/>
            <SidebarItem
              icon={<Settings size={18} />}
              title="Settings"
              onClick={() => navigate('/settings')}
            />

            <SidebarItem
              icon={<LogOut size={18} />}
              title="Logout"
              onClick={handleLogout}
            />

          </div>
        </aside>

        {/* CONTENT */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8 md:py-10 lg:pl-80">
          <button
  onClick={() => setSidebarOpen(true)}
  className="mb-6 px-4 py-2 rounded-xl bg-black/40 border border-white/20 hover:bg-black/60 lg:hidden"
>
  ☰ Menu
</button>

          {/* WELCOME */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 text-center md:text-left"
          >
            <h1 className="text-3xl md:text-5xl font-bold mb-3">
              Welcome back,
              <span className="bg-gradient-to-r from-violet-400 to-pink-500 bg-clip-text text-transparent">
                {' '}
                {user?.email?.split('@')[0]}
              </span>
              !
            </h1>

            <p className="text-white/70">
              Find your perfect co-founder and build the future.
            </p>
          </motion.div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

            <StatCard
              icon={<Heart size={24} />}
              label="Connections"
              value={connections?.length || 0}
              color="text-pink-400"
            />

            <StatCard
              icon={<MessageCircle size={24} />}
              label="Messages"
              value="0"
              color="text-cyan-400"
            />

            <StatCard
              icon={<CreditCard size={24} />}
              label="Plan"
              value={subscription?.plan || 'Free'}
              color="text-green-400"
            />

            <StatCard
              icon={<Search size={24} />}
              label="Matches"
              value="0"
              color="text-violet-400"
            />

          </div>

          {/* PROFILE */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            <div className="lg:col-span-2 bg-black/40 border border-white/20 rounded-3xl p-4 sm:p-8">

              <h2 className="text-2xl font-bold mb-6 text-center md:text-left">
                Founder Profile
              </h2>

              <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">

                <div className="w-28 h-28 rounded-full overflow-hidden bg-black/30 flex items-center justify-center flex-shrink-0">

                  {userProfile?.profile_picture ? (
                    <img
                      src={userProfile.profile_picture}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserCircle size={80} />
                  )}

                </div>

                <div className="flex-1">

                  <h3 className="text-xl font-semibold">
  {userProfile?.full_name || user?.email}
</h3>


                  <p className="text-violet-300 mt-1">
                    {userProfile?.headline || 'Founder'}
                  </p>

                  <p className="text-white/70 mt-2">
                    📍 {userProfile?.location || 'Location not added'}
                  </p>

                  <p className="text-white/70">
                    🏢 {userProfile?.current_company || 'Company not added'}
                  </p>

                  <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-5">

  <button
    onClick={() => navigate('/settings')}
    className="px-5 py-2 rounded-xl bg-gradient-to-r from-violet-500 to-pink-500"
  >
    Edit Profile
  </button>

  <button
    onClick={() => navigate('/view-profile')}
    className="px-5 py-2 rounded-xl border border-violet-500 hover:bg-violet-500/20"
  >
    View Profile
  </button>
  <button
  onClick={() => navigate('/my-posts')}
  className="px-5 py-2 rounded-xl border border-cyan-500 hover:bg-cyan-500/20"
>
  View Posts
</button>
<button
  onClick={() => navigate('/feed')}
  className="px-5 py-2 rounded-xl border border-green-500 hover:bg-green-500/20"
>
  Feed
</button>

</div>

                </div>

              </div>

            </div>

            {/* QUICK ACTIONS */}
            <div className="space-y-4">

              <ActionCard
                icon={<Search />}
                title="Browse Founders"
                onClick={() => navigate('/browse')}
              />

              <ActionCard
                icon={<Heart />}
                title="My Matches"
                onClick={() => navigate('/matches')}
              />

            </div>

          </div>
        </main>

      </div>
<div className="fixed top-6 right-6 z-[9999]">

  <button
    onClick={() => {
      console.log('Bell clicked')
      navigate('/notifications')
    }}
    className="p-2 bg-black rounded-full"
  >
    <Bell size={28} />
  </button>

</div>
    </div>
  )
}

/* SIDEBAR */

function SidebarItem({ icon, title, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-violet-400 transition"
    >
      {icon}
      {title}
    </button>
  )
}

/* INFO CARD */

function InfoCard({ label, value }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4">
      <p className="text-white/60 text-sm">
        {label}
      </p>

      <p className="text-lg font-semibold mt-1">
        {value || 'Not Added'}
      </p>
    </div>
  )
}

/* STAT CARD */

function StatCard({ icon, label, value, color }) {
  return (
    <div className="bg-black/40 border border-white/20 rounded-2xl p-6">

      <div className={`mb-3 ${color}`}>
        {icon}
      </div>

      <p className="text-white/70 text-sm">
        {label}
      </p>

      <h2 className="text-3xl font-bold mt-2">
        {value}
      </h2>

    </div>
  )
}

/* ACTION CARD */

function ActionCard({ icon, title, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-black/40 border border-white/20 rounded-2xl p-6 text-left hover:bg-black/50 hover:scale-[1.02] transition"
    >
      <div className="text-violet-400 mb-3">
        {icon}
      </div>

      <h3 className="font-semibold text-lg">
        {title}
      </h3>
    </button>
  )
}