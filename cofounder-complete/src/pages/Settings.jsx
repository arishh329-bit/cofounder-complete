import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore, useUserStore, useProfileStore } from '../context/store'
import { LogOut, Camera, Save, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

export default function Settings() {
  const navigate = useNavigate()
  const user = useAuthStore(state => state.user)
  const logout = useAuthStore(state => state.logout)
  const { userProfile, uploadProfilePhoto, updateProfile, loading: userLoading } = useUserStore()
  const { currentProfile, createOrUpdateProfile, loading: profileLoading } = useProfileStore()
const [sidebarOpen, setSidebarOpen] = useState(false)
const [formData, setFormData] = useState({
  headline: '',
  bio: '',
  experience_years: '',
  location: '',
  current_company: '',
  preferred_role: '',
  startup_idea: '',

  phone: '',
  industry: '',
  country: '',
  startup_name: '',
  startup_description: '',
  investment_amount: '',
  equity_offering: '',
  linkedin_url: '',
  github_url: '',
  twitter_url: '',
  website_url: '',
  skills: '',
  timezone: '',
  professional_role: ''
})

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    if (currentProfile) {
     setFormData({
  headline: currentProfile.headline || '',
  bio: currentProfile.bio || '',
  experience_years: currentProfile.experience_years || '',
  location: currentProfile.location || '',
  current_company: currentProfile.current_company || '',
  preferred_role: currentProfile.preferred_role || '',
  startup_idea: currentProfile.startup_idea || '',

  phone: currentProfile.phone || '',
  industry: currentProfile.industry || '',
  country: currentProfile.country || '',
  startup_name: currentProfile.startup_name || '',
  startup_description: currentProfile.startup_description || '',
  investment_amount: currentProfile.investment_amount || '',
  equity_offering: currentProfile.equity_offering || '',
  linkedin_url: currentProfile.linkedin_url || '',
  github_url: currentProfile.github_url || '',
  twitter_url: currentProfile.twitter_url || '',
  website_url: currentProfile.website_url || '',
  skills: currentProfile.skills || '',
  timezone: currentProfile.timezone || '',
  professional_role: currentProfile.professional_role || ''
})
    }
  }, [user, currentProfile, navigate])

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    try {
      const { error } = await uploadProfilePhoto(user.id, file)
      if (error) {
        toast.error('Failed to upload photo')
        return
      }
      toast.success('Photo updated!')
    } catch (err) {
      toast.error('An error occurred')
    }
  }

 const handleSaveProfile = async () => {
  try {
    const { error } = await createOrUpdateProfile(user.id, {
      ...formData,
      experience_years: parseInt(formData.experience_years) || 0,
      investment_amount: parseFloat(formData.investment_amount) || 0,
      equity_offering: parseFloat(formData.equity_offering) || 0
    })

      if (error) {
        toast.error('Failed to update profile')
        return
      }

      toast.success('Profile updated!')
    } catch (err) {
      toast.error('An error occurred')
    }
  }

  const handleLogout = async () => {
    try {
      const { error } = await logout()
      if (error) {
        toast.error('Logout failed')
        return
      }
      toast.success('Logged out')
      navigate('/')
    } catch (err) {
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
  playsInline
  preload="auto"
  className="absolute inset-0 w-full h-full object-cover opacity-20"
>
  <source src="/videos/bg.mp4" type="video/mp4" />
</video>

      <div className="absolute inset-0 bg-gradient-to-br from-dark/95 via-dark/90 to-dark/95" />

      <div className="relative z-10">
        {/* Header */}
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-12 border-b border-white/10 backdrop-blur-sm bg-white/5">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-light/60 hover:text-light mb-6 transition"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <h1 className="text-4xl font-bold">Settings</h1>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-4 md:px-12 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Profile Section */}
            <div className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-3xl p-4 sm:p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>

              {/* Photo Upload */}
              <div className="mb-8">
                <label className="block text-sm font-semibold mb-4">Profile Photo</label>
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex-shrink-0 flex items-center justify-center">
                    {userProfile?.profile_picture ? (
                      <img
                        src={userProfile.profile_picture}
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl">👤</span>
                    )}
                  </div>

                  <label className="cursor-pointer">
                    <div className="flex items-center gap-2 px-6 py-2 bg-primary hover:bg-primary/90 rounded-lg transition font-semibold">
                      <Camera size={18} />
                      Change Photo
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Form Fields */}
             {/* Form Fields */}
<div className="space-y-6">

  {/* About You */}
  <div>
    <label className="block text-sm font-semibold mb-2">
      About You
    </label>
    <textarea
      value={formData.bio}
      onChange={(e) =>
        setFormData({ ...formData, bio: e.target.value })
      }
      rows={4}
      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
    />
  </div>

  {/* Two Column Layout */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    <div>
      <label className="block text-sm font-semibold mb-2">
        Professional Headline
      </label>
      <input
        type="text"
        value={formData.headline}
        onChange={(e) =>
          setFormData({ ...formData, headline: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Professional Role
      </label>
      <input
        type="text"
        value={formData.professional_role}
        onChange={(e) =>
          setFormData({ ...formData, professional_role: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Industry
      </label>
      <input
        type="text"
        value={formData.industry}
        onChange={(e) =>
          setFormData({ ...formData, industry: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Skills
      </label>
      <input
        type="text"
        value={formData.skills}
        onChange={(e) =>
          setFormData({ ...formData, skills: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Experience Years
      </label>
      <input
        type="number"
        value={formData.experience_years}
        onChange={(e) =>
          setFormData({ ...formData, experience_years: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Preferred Role
      </label>
      <select
        value={formData.preferred_role}
        onChange={(e) =>
          setFormData({ ...formData, preferred_role: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      >
        <option value="">Select Role</option>
        <option value="Technical">Technical</option>
        <option value="Business">Business</option>
        <option value="Design">Design</option>
        <option value="Hybrid">Hybrid</option>
      </select>
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Phone
      </label>
      <input
        type="text"
        value={formData.phone}
        onChange={(e) =>
          setFormData({ ...formData, phone: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Country
      </label>
      <input
        type="text"
        value={formData.country}
        onChange={(e) =>
          setFormData({ ...formData, country: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Location
      </label>
      <input
        type="text"
        value={formData.location}
        onChange={(e) =>
          setFormData({ ...formData, location: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Timezone
      </label>
      <input
        type="text"
        value={formData.timezone}
        onChange={(e) =>
          setFormData({ ...formData, timezone: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Current Company
      </label>
      <input
        type="text"
        value={formData.current_company}
        onChange={(e) =>
          setFormData({ ...formData, current_company: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Startup Name
      </label>
      <input
        type="text"
        value={formData.startup_name}
        onChange={(e) =>
          setFormData({ ...formData, startup_name: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Investment Amount
      </label>
      <input
        type="number"
        value={formData.investment_amount}
        onChange={(e) =>
          setFormData({ ...formData, investment_amount: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Equity Offering %
      </label>
      <input
        type="number"
        value={formData.equity_offering}
        onChange={(e) =>
          setFormData({ ...formData, equity_offering: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        LinkedIn URL
      </label>
      <input
        type="url"
        value={formData.linkedin_url}
        onChange={(e) =>
          setFormData({ ...formData, linkedin_url: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        GitHub URL
      </label>
      <input
        type="url"
        value={formData.github_url}
        onChange={(e) =>
          setFormData({ ...formData, github_url: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Twitter URL
      </label>
      <input
        type="url"
        value={formData.twitter_url}
        onChange={(e) =>
          setFormData({ ...formData, twitter_url: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

    <div>
      <label className="block text-sm font-semibold mb-2">
        Website URL
      </label>
      <input
        type="url"
        value={formData.website_url}
        onChange={(e) =>
          setFormData({ ...formData, website_url: e.target.value })
        }
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
      />
    </div>

  </div>

  {/* Full Width Textareas */}

  <div>
    <label className="block text-sm font-semibold mb-2">
      Startup Idea
    </label>
    <textarea
      rows={4}
      value={formData.startup_idea}
      onChange={(e) =>
        setFormData({ ...formData, startup_idea: e.target.value })
      }
      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
    />
  </div>

  <div>
    <label className="block text-sm font-semibold mb-2">
      Startup Description
    </label>
    <textarea
      rows={4}
      value={formData.startup_description}
      onChange={(e) =>
        setFormData({ ...formData, startup_description: e.target.value })
      }
      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3"
    />
  </div>

</div>

              {/* Save Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSaveProfile}
                disabled={loading}
                className="w-full mt-8 bg-gradient-to-r from-primary to-accent py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-primary/50 transition disabled:opacity-50"
              >
                <Save size={20} />
                {loading ? 'Saving...' : 'Save Changes'}
              </motion.button>
            </div>

            {/* Account Section */}
            <div className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-3xl p-4 sm:p-8">
              <h2 className="text-2xl font-bold mb-6">Account Settings</h2>

              <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="font-semibold mb-2">Email</p>
                  <p className="text-light/60">{user?.email}</p>
                </div>

                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="font-semibold mb-2">Account Created</p>
                  <p className="text-light/60">{user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</p>
                </div>
              </div>

              {/* Logout Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              onClick={() => {
  setSidebarOpen(false)
  handleLogout()
}}
                className="w-full mt-8 border border-red-500/50 hover:border-red-500 text-red-500 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
              >
                <LogOut size={20} />
                Logout
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
