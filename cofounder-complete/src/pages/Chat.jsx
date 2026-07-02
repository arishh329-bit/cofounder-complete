import React, { useEffect, useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuthStore, useChatStore, useUserStore } from '../context/store'
import { Send, Lock, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'
import { supabase } from '../config/supabase'
import { motion } from 'framer-motion'

export default function Chat() {
  const navigate = useNavigate()
  const { roomId } = useParams()
  const user = useAuthStore(state => state.user)
  const { subscription } = useUserStore()
  const { chatRooms, messages, sendMessage, fetchChatRooms, fetchMessages, currentRoomId, setCurrentRoom } = useChatStore()
const messagesEndRef = useRef(null)
  const [messageText, setMessageText] = useState('')
  const [selectedRoom, setSelectedRoom] = useState(null)
const scrollToBottom = () => {
  messagesEndRef.current?.scrollIntoView({
    behavior: 'smooth'
  })
}
  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    fetchChatRooms(user.id)
  }, [user, fetchChatRooms, navigate])

  useEffect(() => {
    if (roomId) {
      setCurrentRoom(roomId)
      const room = chatRooms.find(r => r.id === roomId)
      setSelectedRoom(room)
      if (room) {
        fetchMessages(roomId)
      }
    }
  }, [roomId, chatRooms, setCurrentRoom, fetchMessages])
  
  useEffect(() => {
  if (!selectedRoom) return

  const channel = supabase
    .channel(`chat-${selectedRoom.id}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `room_id=eq.${selectedRoom.id}`
      },
      () => {
        fetchMessages(selectedRoom.id)
      }
    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}, [selectedRoom])

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedRoom) {
      toast.error('Please select a chat and enter a message')
      return
    }

    // Check if user needs to pay for messaging
    if (subscription?.plan === 'free') {
      navigate(`/payment/${selectedRoom.id}`)
      return
    }

    try {
      const { error } = await sendMessage(selectedRoom.id, user.id, messageText)
      if (error) {
        toast.error('Failed to send message')
        return
      }
      setMessageText('')
    } catch (err) {
      toast.error('An error occurred')
    }
  }

  const currentMessages = messages[selectedRoom?.id] || []
useEffect(() => {
  scrollToBottom()
}, [currentMessages])
  return (
    <div className="min-h-screen bg-dark text-light relative overflow-hidden flex">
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

      <div className="relative z-10 w-full flex">
        {/* Sidebar - Chat List */}
        <div className={`w-full md:w-80 border-r border-white/10 flex flex-col backdrop-blur-sm bg-white/5 ${selectedRoom ? 'hidden md:flex' : 'flex'}`}>
          {/* Header */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center gap-3 mb-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="p-2 hover:bg-white/10 rounded-lg transition"
              >
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-2xl font-bold">Messages</h1>
            </div>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            {chatRooms.length === 0 ? (
              <div className="p-6 text-center text-light/60">
                <p>No messages yet</p>
                <p className="text-sm mt-2">Send a match request to start chatting</p>
              </div>
            ) : (
              chatRooms.map(room => {
                const otherUser = room.user1_id === user.id ? room.user2 : room.user1
                return (
                  <motion.button
                    key={room.id}
                   onClick={() => {
  setSelectedRoom(room)
  fetchMessages(room.id)
}}
                    className={`w-full p-4 border-b border-white/10 text-left hover:bg-white/10 transition ${
                      selectedRoom?.id === room.id ? 'bg-white/10' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex-shrink-0 flex items-center justify-center">
                        {otherUser?.profile_picture ? (
                          <img
                            src={otherUser.profile_picture}
                            alt="Avatar"
                            className="w-full h-full rounded-full object-cover"
                          />
                        ) : (
                          <span>👤</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{otherUser?.full_name}</p>
                        <p className="text-light/50 text-sm truncate">Chat now</p>
                      </div>
                    </div>
                  </motion.button>
                )
              })
            )}
          </div>
        </div>

        {/* Chat Area */}
       <div className={`flex-1 flex-col h-screen ${selectedRoom ? 'flex' : 'hidden md:flex'}`}>
          {selectedRoom ? (
            <>
              {/* Chat Header */}
              <div className="p-6 border-b border-white/10 backdrop-blur-sm bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedRoom(null)}
                    className="p-2 hover:bg-white/10 rounded-lg transition md:hidden"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <div>
                    <h2 className="text-xl font-bold">
                      {selectedRoom.user1_id === user.id
                        ? selectedRoom.user2?.full_name
                        : selectedRoom.user1?.full_name}
                    </h2>
                    <p className="text-light/60 text-sm">Online</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
             <div className="flex-1 overflow-y-auto p-6 space-y-4 min-h-0">
                {subscription?.plan === 'free' && (
                  <div className="flex justify-center my-6">
                    <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-4 max-w-sm text-center">
                      <Lock size={24} className="mx-auto mb-2 text-yellow-500" />
                      <p className="text-yellow-100 text-sm">
                        Upgrade to Pro to unlock unlimited messaging
                      </p>
                    </div>
                  </div>
                )}

                {currentMessages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.sender_id === user.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.sender_id === user.id
                          ? 'bg-gradient-to-r from-primary to-accent text-light'
                          : 'bg-white/10 text-light'
                      }`}
                    >
                      <p>{msg.message}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {new Date(msg.created_at).toLocaleTimeString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
                <div ref={messagesEndRef}></div>
              </div>

              {/* Message Input */}
              {subscription?.plan !== 'free' ? (
                <div className="p-6 border-t border-white/10 backdrop-blur-sm bg-white/5">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type your message..."
                      className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition"
                    />
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSendMessage}
                      className="p-3 rounded-lg bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50 transition"
                    >
                      <Send size={20} />
                    </motion.button>
                  </div>
                </div>
              ) : (
                <div className="p-6 border-t border-white/10 backdrop-blur-sm bg-white/5">
                  <button
                    onClick={() => navigate(`/payment/${selectedRoom.id}`)}
                    className="w-full p-3 rounded-lg bg-gradient-to-r from-primary to-accent font-semibold hover:shadow-lg hover:shadow-primary/50 transition flex items-center justify-center gap-2"
                  >
                    <Lock size={18} />
                    Unlock Messaging for $1
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-light/60">Select a chat to start messaging</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
