import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAuthStore } from '../context/store'
import { notificationService } from '../config/supabase'

export default function Notifications() {

  const navigate = useNavigate()

  const user =
    useAuthStore(
      state => state.user
    )

  const [
    notifications,
    setNotifications
  ] = useState([])

  const [
    loading,
    setLoading
  ] = useState(true)

  useEffect(() => {

    if (user?.id) {
      loadNotifications()
    }

  }, [user])

  const loadNotifications =
    async () => {

      setLoading(true)

      const { data, error } =
        await notificationService
          .getNotifications(
            user.id
          )

      if (!error) {
        setNotifications(
          data || []
        )
      }

      setLoading(false)
    }

  const handleNotificationClick =
    async (notification) => {

      if (!notification.is_read) {

        await notificationService
          .markAsRead(
            notification.id
          )

        loadNotifications()
      }

      // Optional navigation based on notification type

      if (
        notification.type === 'chat'
      ) {

        navigate('/chat')

      } else if (
        notification.type === 'new_post'
      ) {

        navigate('/feed')

      } else if (
        notification.type === 'comment'
      ) {

        navigate('/my-posts')

      } else if (
        notification.type === 'reply'
      ) {

        navigate('/Feed')

      } else if (
        notification.type === 'connection_request'
      ) {

        navigate('/matches')

      }
    }

  return (

    <div className="min-h-screen bg-black text-white px-4 py-6 md:p-8">

      <button
        onClick={() =>
          navigate('/dashboard')
        }
        className="mb-6 px-4 py-2 bg-violet-600 rounded-lg"
      >
        ← Back
      </button>

      <h1 className="text-4xl font-bold mb-8">
        Notifications
      </h1>

      {loading ? (

        <div>
          Loading...
        </div>

      ) : notifications.length === 0 ? (

        <div className="bg-white/5 p-5 rounded-xl">
          No Notifications Yet
        </div>

      ) : (

        notifications.map(
          notification => (

            <div
              key={notification.id}
              onClick={() =>
                handleNotificationClick(
                  notification
                )
              }
              className={`p-4 rounded-xl mb-4 cursor-pointer border transition ${
                notification.is_read
                  ? 'bg-white/5 border-white/10'
                  : 'bg-violet-600/20 border-violet-500'
              }`}
            >

              <p className="font-semibold text-lg">
                {notification.title}
              </p>

              <p className="text-sm text-cyan-400 mt-1">
                {notification.type}
              </p>

              <p className="text-xs text-white/50 mt-2">
                {new Date(
                  notification.created_at
                ).toLocaleString()}
              </p>

            </div>

          )
        )

      )}

    </div>
  )
}