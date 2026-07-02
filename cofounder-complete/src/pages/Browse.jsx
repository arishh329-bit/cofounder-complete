import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore, useProfileStore, useMatchingStore, useUserStore } from '../context/store'
import { Heart, X, MessageCircle, Star, MapPin, Briefcase, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion, AnimatePresence } from 'framer-motion'
import { calculateMatchScore } from '../config/supabase'

export default function Browse() {
  const navigate = useNavigate()
  const user = useAuthStore(state => state.user)
const {
  profiles,
  currentProfile: myProfile,
  fetchAllProfiles,
  file,
  loading
} = useProfileStore()
  const { sendMatchRequest, loading: matchLoading } = useMatchingStore()
 const {
  subscription,
  fetchSubscription
} = useUserStore()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [message, setMessage] = useState('')
  const [showMessageInput, setShowMessageInput] = useState(false)
  const [skillFilter, setSkillFilter] = useState('')
const [locationFilter, setLocationFilter] = useState('')
const [roleFilter, setRoleFilter] = useState('')
const [companyFilter, setCompanyFilter] = useState('')
const [ideaFilter, setIdeaFilter] = useState('')
const [experienceFilter, setExperienceFilter] = useState('')
const calculateMatchPercentage = (otherProfile) => {
  if (!myProfile?.headline || !otherProfile?.headline) return 0

  return Math.round(
    calculateMatchScore(myProfile, otherProfile) * 100
  )
}
useEffect(() => {
  if (!user) return

  fetchSubscription(user.id)
  file(user.id)
  fetchAllProfiles(user.id)

}, [user, fetchSubscription, file, fetchAllProfiles])
if (loading) {
  return <Loading />
}



const filteredProfiles = profiles.filter(profile => {
  const skillMatch =
    !skillFilter ||
    profile.headline?.toLowerCase().includes(skillFilter.toLowerCase())

  const locationMatch =
    !locationFilter ||
    profile.location?.toLowerCase().includes(locationFilter.toLowerCase())

  const roleMatch =
    !roleFilter ||
    profile.preferred_role?.toLowerCase().includes(roleFilter.toLowerCase())

  const companyMatch =
    !companyFilter ||
    profile.current_company?.toLowerCase().includes(companyFilter.toLowerCase())

  const ideaMatch =
    !ideaFilter ||
    profile.startup_idea?.toLowerCase().includes(ideaFilter.toLowerCase())

  const experienceMatch =
    !experienceFilter ||
    profile.experience_years >= Number(experienceFilter)

  return (
    skillMatch &&
    locationMatch &&
    roleMatch &&
    companyMatch &&
    ideaMatch &&
    experienceMatch
  )
})
console.log("Profiles:", profiles)
console.log("Filtered:", filteredProfiles)
console.log("Current Index:", currentIndex)

const currentProfile = filteredProfiles[currentIndex]

  const handleLike = async () => {
    if (!currentProfile) return

    try {
      const { error } = await sendMatchRequest(user.id, currentProfile.user_id, message)
      if (error) {
        toast.error('Failed to send match request')
        return
      }

      toast.success('Match request sent!')
      setMessage('')
      setShowMessageInput(false)
      goNext()
    } catch (err) {
      toast.error('An error occurred')
    }
  }

  const handlePass = () => {
    goNext()
  }

  const goNext = () => {
   if (currentIndex < filteredProfiles.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
     toast('No more profiles to browse')
    }
  }

 const goPrevious = () => {
  console.log("Previous clicked")

  if (currentIndex > 0) {
    setCurrentIndex(currentIndex - 1)
  }
}

  if (!currentProfile) {
    console.log('MY PROFILE:', myProfile)
console.log('CURRENT PROFILE:', currentProfile)
    return (
      <div className="min-h-screen bg-dark text-light flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">No profiles available</h1>
          <p className="text-light/60 mb-6">Check back later for more co-founders</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-6 py-2 bg-primary rounded-lg hover:bg-primary/90"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }


  return (
    <div className="min-h-screen bg-dark text-light relative overflow-hidden py-12">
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

      <div className="relative z-10">
        <div className="absolute top-6 left-6 z-20">
  <button
    onClick={() => navigate('/dashboard')}
    className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 hover:bg-white/20 transition"
  >
    ← Back
  </button>
</div>
      <div className="w-full px-4 md:px-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold mb-2">Discover Co-Founders</h1>
            <p className="text-light/60">Swipe to find your perfect match</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
  <input
    type="text"
    placeholder="Skill (Headline)"
    value={skillFilter}
    onChange={(e) => {
      setSkillFilter(e.target.value)
      setCurrentIndex(0)
    }}
    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
  />

  <input
    type="text"
    placeholder="City"
    value={locationFilter}
    onChange={(e) => {
      setLocationFilter(e.target.value)
      setCurrentIndex(0)
    }}
    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
  />

  <input
    type="text"
    placeholder="Role"
    value={roleFilter}
    onChange={(e) => {
      setRoleFilter(e.target.value)
      setCurrentIndex(0)
    }}
    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
  />

  <input
    type="text"
    placeholder="Company"
    value={companyFilter}
    onChange={(e) => {
      setCompanyFilter(e.target.value)
      setCurrentIndex(0)
    }}
    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
  />

  <input
    type="text"
    placeholder="Startup Idea"
    value={ideaFilter}
    onChange={(e) => {
      setIdeaFilter(e.target.value)
      setCurrentIndex(0)
    }}
    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
  />

  <input
    type="number"
    placeholder="Min Experience"
    value={experienceFilter}
    onChange={(e) => {
      setExperienceFilter(e.target.value)
      setCurrentIndex(0)
    }}
    className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white"
  />
</div>

          {/* Card Stack */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
  {filteredProfiles.map(profile => (
    <div
      key={profile.user_id}
     className="w-full backdrop-blur-xl border border-white/10 bg-white/5 rounded-3xl overflow-hidden shadow-2xl"
    >
      <div className="relative h-80 bg-gradient-to-br from-primary/20 to-accent/20">
        {profile.users?.profile_picture ? (
          <img
            src={profile.users.profile_picture}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-6xl">👤</div>
          </div>
        )}
      </div>

      <div className="p-8">
        <h2 className="text-3xl font-bold mb-2">
          {profile.users?.full_name}
        </h2>

        <p className="text-primary font-semibold text-lg">
          {profile.headline}
        </p>
        <p className="text-green-400 font-semibold mt-2">
  Match Score: {calculateMatchPercentage(profile)}%
</p>

        <p className="mt-4 text-light/80">
          {profile.bio}
        </p>

        <button
          onClick={() =>
            navigate(`/founder-profile/${profile.user_id}`)
          }
          className="mt-4 w-full py-3 bg-primary rounded-lg"
        >
          View Full Profile
        </button>
        <div className="mt-6 flex justify-center gap-3">



 
<button
  onClick={() => navigate(`/chat/${profile.room_id}`)}
  className="p-3 rounded-full border-2 border-accent/50 hover:border-accent bg-accent/10"
>
  <MessageCircle size={20} />
</button>

<button
  onClick={async () => {
    const { error } = await sendMatchRequest(
      user.id,
      profile.user_id,
      ''
    )

    if (error) {
      toast.error('Failed to send request')
    } else {
      toast.success('Connection request sent!')
    }
  }}
  className="p-3 rounded-full bg-gradient-to-r from-primary to-accent"
>
  <Heart size={20} fill="currentColor" />
</button>

  <button
    onClick={() => navigate('/matches')}
    className="p-3 rounded-full border border-white/20 hover:border-white/40"
  >
    →
  </button>

</div>
      </div>
    </div>
  ))}</div>
</div>

          {/* Message Input */}
          {showMessageInput && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 backdrop-blur-xl border border-white/10 bg-white/5 rounded-2xl"
            >
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Send a message with your match request..."
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-light focus:outline-none focus:border-primary resize-none"
              />
            </motion.div>
          )}

          
          {/* Progress */}
          <div className="mt-8 text-center text-light/60 text-sm">
            Profile {currentIndex + 1} of {filteredProfiles.length}
          </div>
        </div>
      </div>
   
  )
}

function Loading() {
  return (
    <div className="min-h-screen bg-dark text-light flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4" />
        <p className="text-light/60">Loading profiles...</p>
      </div>
    </div>
  )
}
