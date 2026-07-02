import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore, useMatchingStore } from '../context/store'
import { Check, X, MessageCircle, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

export default function Matches() {
  const navigate = useNavigate()
  const user = useAuthStore(state => state.user)
  const { matchRequests, connections, fetchMatchRequests, fetchConnections, acceptMatchRequest, rejectMatchRequest, loading } = useMatchingStore()

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    fetchMatchRequests(user.id)
    fetchConnections(user.id)
  }, [user, fetchMatchRequests, fetchConnections, navigate])

  const handleAccept = async (requestId, senderId) => {
    try {
      const { error } = await acceptMatchRequest(requestId)
      if (error) {
        toast.error('Failed to accept match')
        return
      }
      toast.success('Match accepted! You can now message.')
      fetchMatchRequests(user.id)
      fetchConnections(user.id)
    } catch (err) {
      toast.error('An error occurred')
    }
  }

  const handleReject = async (requestId) => {
    try {
      const { error } = await rejectMatchRequest(requestId)
      if (error) {
        toast.error('Failed to reject match')
        return
      }
      toast.success('Match rejected')
      fetchMatchRequests(user.id)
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

      <div className="relative z-10">
        {/* Header */}
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-8 border-b border-white/10 backdrop-blur-sm bg-white/5">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 text-light/60 hover:text-light mb-6 transition"
          >
            <ArrowLeft size={20} />
            Back
          </button>
          <h1 className="text-4xl font-bold">My Matches</h1>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-12">
          {/* Pending Requests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold mb-6">Match Requests</h2>
            {matchRequests.length === 0 ? (
              <div className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-2xl p-12 text-center">
                <p className="text-light/60 mb-4">No pending match requests</p>
                <button
                  onClick={() => navigate('/browse')}
                  className="px-6 py-2 bg-primary rounded-lg hover:bg-primary/90 transition"
                >
                  Browse Founders
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                {matchRequests.map((request) => (
                  <motion.div
                    key={request.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-2xl p-6 hover:border-primary/50 transition"
                  >
                    {/* User Info */}
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex-shrink-0 flex items-center justify-center">
                        {request.sender?.profile_picture ? (
                          <img
                            src={request.sender.profile_picture}
                            alt={request.sender.full_name}
                            className="w-full h-full rounded-full object-cover"
                          />
                        ) : (
                          <span className="text-2xl">👤</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg truncate">{request.sender?.full_name}</h3>
                        <p className="text-light/60 text-sm">Sent {new Date(request.created_at).toLocaleDateString()}</p>
                      </div>
                    </div>

                    {/* Message */}
                    {request.message && (
                      <p className="text-light/70 mb-4 p-3 bg-white/5 rounded-lg border border-white/10">
                        {request.message}
                      </p>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAccept(request.id, request.sender_id)}
                        disabled={loading}
                        className="flex-1 p-2 rounded-lg bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition flex items-center justify-center gap-2 font-semibold disabled:opacity-50"
                      >
                        <Check size={18} />
                        Accept
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleReject(request.id)}
                        disabled={loading}
                        className="flex-1 p-2 rounded-lg border border-white/20 hover:border-white/40 transition flex items-center justify-center gap-2 font-semibold disabled:opacity-50"
                      >
                        <X size={18} />
                        Reject
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Accepted Connections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold mb-6">Connections</h2>
            {connections.length === 0 ? (
              <div className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-2xl p-12 text-center">
                <p className="text-light/60 mb-4">No connections yet</p>
                <p className="text-light/50 text-sm mb-6">Start by accepting match requests or sending new ones</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {connections.map((connection) => {
                  const otherUser = connection.user1_id === user.id ? connection.user2 : connection.user1
                  return (
                    <motion.div
                      key={connection.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-2xl p-6 hover:border-accent/50 transition"
                    >
                      {/* User Info */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex-shrink-0 flex items-center justify-center">
                          {otherUser?.profile_picture ? (
                            <img
                              src={otherUser.profile_picture}
                              alt={otherUser.full_name}
                              className="w-full h-full rounded-full object-cover"
                            />
                          ) : (
                            <span className="text-2xl">👤</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-lg truncate">{otherUser?.full_name}</h3>
                          <p className="text-accent font-semibold text-sm">
                            {Math.round(connection.matched_score * 100)}% Compatible
                          </p>
                        </div>
                      </div>

                      {/* Message Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/chat')}
                        className="w-full p-2 rounded-lg bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition flex items-center justify-center gap-2 font-semibold"
                      >
                        <MessageCircle size={18} />
                        Message
                      </motion.button>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
