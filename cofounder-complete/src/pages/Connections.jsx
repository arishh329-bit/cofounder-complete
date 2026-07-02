import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  useAuthStore,
  useMatchingStore,
  useProfileStore
} from '../context/store'

import { calculateMatchScore } from '../config/supabase'

export default function Connections() {
  const navigate = useNavigate()

  const user = useAuthStore(state => state.user)

  const {
    fetchConnections
  } = useMatchingStore()

  const {
    currentProfile: myProfile,
    file
  } = useProfileStore()

  const [connections, setConnections] = useState([])

  useEffect(() => {
    if (!user) return

    loadConnections()
    file(user.id)
  }, [user])

  const loadConnections = async () => {
    const { data } = await fetchConnections(user.id)

    if (data) {
      setConnections(data)
    }
  }

  if (!myProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark text-white px-4 py-6 md:p-8">

      <h1 className="text-4xl font-bold mb-8">
        Connected People
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {connections.map(connection => {

          const rawUser =
            connection.user1_id === user.id
              ? connection.user2
              : connection.user1

          const otherUser = {
            ...rawUser,
            ...(Array.isArray(rawUser.profiles)
              ? rawUser.profiles[0]
              : rawUser.profiles)
          }

          const matchPercentage = Math.round(
            calculateMatchScore(myProfile, otherUser) * 100
          )

          return (
            <div
              key={connection.id}
              className="bg-white/5 border border-white/10 rounded-2xl p-6"
            >

              <img
                src={
                  otherUser.profile_picture ||
                  'https://via.placeholder.com/150'
                }
                alt=""
                className="w-24 h-24 rounded-full mx-auto object-cover"
              />

              <h2 className="text-xl font-bold text-center mt-4">
                {otherUser.full_name}
              </h2>

              <div className="text-center mt-3">
                Match Score
              </div>

              <div className="text-center text-green-400 font-bold text-2xl">
                {matchPercentage}%
              </div>

              <div className="mt-6 flex gap-3">

                <button
                  onClick={() =>
                    navigate(`/founder-profile/${otherUser.id}`)
                  }
                  className="flex-1 bg-primary py-2 rounded-lg"
                >
                  View Profile
                </button>

                <button
                  onClick={() =>
                    navigate(`/feed/${otherUser.id}`)
                  }
                  className="flex-1 bg-accent py-2 rounded-lg"
                >
                  View Posts
                </button>

              </div>

            </div>
          )
        })}

      </div>
    </div>
  )
}