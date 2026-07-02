import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../context/store'
import { useUserStore, useProfileStore } from '../context/store'
import { Camera, ArrowRight, Briefcase, MapPin, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

export default function ProfileSetup() {
  const navigate = useNavigate()
  const user = useAuthStore(state => state.user)
  const { uploadProfilePhoto, loading: userLoading } = useUserStore()
  const { createOrUpdateProfile, loading: profileLoading } = useProfileStore()

  const [profilePhoto, setProfilePhoto] = useState(null)
  const [photoPreview, setPhotoPreview] = useState(null)
  const [headline, setHeadline] = useState('')
  const [bio, setBio] = useState('')
  const [experience, setExperience] = useState('')
  const [currentCompany, setCurrentCompany] = useState('')
  const [location, setLocation] = useState('')
  const [preferredRole, setPreferredRole] = useState('')
  const [startupIdea, setStartupIdea] = useState('')

  const handlePhotoSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      setProfilePhoto(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!headline || !bio) {
      toast.error('Please fill in headline and bio')
      return
    }

    try {
      // Upload photo if selected
      if (profilePhoto) {
        const { error: photoError } = await uploadProfilePhoto(user.id, profilePhoto)
        if (photoError) {
          toast.error('Failed to upload photo')
          return
        }
      }

      // Create profile
      const { error: profileError } = await createOrUpdateProfile(user.id, {
        headline,
        bio,
        experience_years: parseInt(experience) || 0,
        current_company: currentCompany,
        location,
        preferred_role: preferredRole,
        startup_idea: startupIdea
      })

      if (profileError) {
        toast.error('Failed to create profile')
        return
      }

      toast.success('Profile created successfully!')
      navigate('/subscriptions')
    } catch (error) {
      toast.error('An error occurred')
    }
  }

  const loading = userLoading || profileLoading

  return (
    <div className="min-h-screen bg-dark text-light relative overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        className="absolute inset-0 w-full h-full object-cover opacity-10"
        src="https://videos.pexels.com/video-files/3052419/3052419-sd_640_360_25fps.mp4"
      />

      <div className="absolute inset-0 bg-gradient-to-br from-dark/95 via-dark/90 to-dark/95" />

      <div className="relative z-10 min-h-screen py-12">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Complete Your Profile</h1>
              <p className="text-light/60 text-lg">Help other founders get to know you better</p>
            </div>

            {/* Form Card */}
            <div className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-3xl p-4 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Profile Photo */}
                <div>
                  <label className="block text-sm font-semibold mb-4">Profile Photo</label>
                  <label className="flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-dashed border-primary/50 cursor-pointer hover:border-primary transition">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Preview" className="w-full h-full rounded-full object-cover" />
                    ) : (
                      <div className="text-center">
                        <Camera className="w-8 h-8 mx-auto text-primary mb-2" />
                        <span className="text-xs text-light/60">Click to upload</span>
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoSelect}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Headline */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Professional Headline</label>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => setHeadline(e.target.value)}
                    placeholder="e.g., Full-stack Developer & AI Enthusiast"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition"
                  />
                  <p className="text-light/50 text-sm mt-2">How would you describe yourself?</p>
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-sm font-semibold mb-2">About You</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about yourself, your experience, and what you're looking for in a co-founder..."
                    rows={5}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition resize-none"
                  />
                </div>

                {/* Two Column Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Experience */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Years of Experience</label>
                    <input
                      type="number"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      placeholder="5"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition"
                    />
                  </div>

                  {/* Preferred Role */}
                  <div>
                    <label className="block text-sm font-semibold mb-2">Preferred Role</label>
                    <select
                      value={preferredRole}
                      onChange={(e) => setPreferredRole(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition"
                    >
                      <option value="">Select a role</option>
                      <option value="Technical">Technical (CTO/Engineer)</option>
                      <option value="Business">Business (CEO/BD)</option>
                      <option value="Design">Design (Product/UX)</option>
                      <option value="Hybrid">Hybrid (Multiple roles)</option>
                    </select>
                  </div>
                </div>

                {/* Current Company */}
                <div>
                  <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                    <Briefcase size={18} />
                    Current Company
                  </label>
                  <input
                    type="text"
                    value={currentCompany}
                    onChange={(e) => setCurrentCompany(e.target.value)}
                    placeholder="Company name or N/A"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                    <MapPin size={18} />
                    Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="City, Country"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition"
                  />
                </div>

                {/* Startup Idea */}
                <div>
                  <label className="block text-sm font-semibold mb-2 flex items-center gap-2">
                    <Zap size={18} />
                    Your Startup Idea
                  </label>
                  <textarea
                    value={startupIdea}
                    onChange={(e) => setStartupIdea(e.target.value)}
                    placeholder="What problem are you solving? What's your vision?"
                    rows={3}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition resize-none"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-primary to-accent py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/50 transition disabled:opacity-50"
                >
                  {loading ? 'Saving profile...' : (
                    <>
                      Continue <ArrowRight size={20} />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
