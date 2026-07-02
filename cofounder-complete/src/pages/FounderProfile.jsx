import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, UserCircle } from 'lucide-react'
import { useUserStore } from '../context/store'
import { motion } from 'framer-motion'

export default function FounderProfile() {
  const navigate = useNavigate()
  const { userId } = useParams()

  const {
    userProfile,
    fetchUserProfile
  } = useUserStore()

  useEffect(() => {
    if (userId) {
      fetchUserProfile(userId)
    }
  }, [userId])

  if (!userProfile) {
    return (
      <div className="min-h-screen bg-dark text-light flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4" />
          <p>Loading Profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden text-white">

      {/* VIDEO */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover brightness-75"
      >
        <source src="/videos/bg.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-6 md:px-6 md:py-10">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate('/browse')}
          className="flex items-center gap-2 mb-8 text-white/70 hover:text-white"
        >
          <ArrowLeft size={20} />
          Back to Browse
        </button>

        {/* PROFILE HEADER */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-black/40 border border-white/20 rounded-3xl p-4 sm:p-8"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-8">

            <div className="w-36 h-36 rounded-full overflow-hidden bg-black/30 flex items-center justify-center flex-shrink-0">
              {userProfile?.profile_picture ? (
                <img
                  src={userProfile.profile_picture}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserCircle size={120} />
              )}
            </div>

            <div>
              <h1 className="text-4xl font-bold">
                {userProfile?.full_name || 'Founder'}
              </h1>

              <p className="text-violet-400 text-xl mt-2">
                {userProfile?.headline || 'Founder'}
              </p>

              <p className="mt-3">
                📍 {userProfile?.location || 'Not Added'}
              </p>

              <p>
                🏢 {userProfile?.current_company || 'Not Added'}
              </p>

              <p>
                💼 {userProfile?.professional_role || 'Not Added'}
              </p>

              <p>
                ⭐ {userProfile?.experience_years || 0} Years Experience
              </p>
            </div>

          </div>
        </motion.div>

        {/* DETAILS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">

          <InfoCard label="Preferred Role" value={userProfile?.preferred_role} />
          <InfoCard label="Industry" value={userProfile?.industry} />
          <InfoCard label="Country" value={userProfile?.country} />
          <InfoCard label="Phone" value={userProfile?.phone} />
          <InfoCard label="Skills" value={userProfile?.skills} />
          <InfoCard label="Timezone" value={userProfile?.timezone} />
          <InfoCard label="Startup Name" value={userProfile?.startup_name} />
          <InfoCard label="Investment Amount" value={userProfile?.investment_amount} />
          <InfoCard label="Equity Offering %" value={userProfile?.equity_offering} />
          <InfoCard label="LinkedIn" value={userProfile?.linkedin_url} />
          <InfoCard label="GitHub" value={userProfile?.github_url} />
          <InfoCard label="Website" value={userProfile?.website_url} />

        </div>

        {/* ABOUT */}
        <div className="bg-black/40 border border-white/20 rounded-3xl p-8 mt-8">

          <h2 className="text-2xl font-bold mb-4">
            About Founder
          </h2>

          <p className="text-white/80">
            {userProfile?.bio || 'No bio added'}
          </p>

        </div>

        {/* STARTUP IDEA */}
        <div className="bg-black/40 border border-white/20 rounded-3xl p-8 mt-8">

          <h2 className="text-2xl font-bold mb-4">
            Startup Idea
          </h2>

          <p className="text-white/80">
            {userProfile?.startup_idea || 'No startup idea added'}
          </p>

        </div>

        {/* STARTUP DESCRIPTION */}
        <div className="bg-black/40 border border-white/20 rounded-3xl p-8 mt-8">

          <h2 className="text-2xl font-bold mb-4">
            Startup Description
          </h2>

          <p className="text-white/80">
            {userProfile?.startup_description || 'No description added'}
          </p>

        </div>

      </div>
    </div>
  )
}

function InfoCard({ label, value }) {
  return (
    <div className="bg-black/40 border border-white/20 rounded-2xl p-5">
      <p className="text-white/60 text-sm">
        {label}
      </p>

      <p className="mt-2 font-semibold break-words">
        {value || 'Not Added'}
      </p>
    </div>
  )
}