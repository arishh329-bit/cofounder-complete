import { create } from 'zustand'
import { authService, userService, profileService, matchingService, chatService } from '../config/supabase'
import { supabase, postService } from '../config/supabase'
export const useAuthStore = create((set) => ({
  user: null,
  loading: true,
  error: null,

  setUser: (user) => set({ user }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  checkAuth: async () => {
    try {
      set({ loading: true })
      const { user, error } = await authService.getCurrentUser()
      if (error) throw error
      set({ user, error: null })
    } catch (error) {
      set({ error })
    } finally {
      set({ loading: false })
    }
  },

  signup: async (email, password, fullName) => {
    try {
      set({ loading: true, error: null })
      const { user, error } = await authService.signup(email, password, fullName)
      if (error) throw error
      set({ user })
      return { user, error: null }
    } catch (error) {
      set({ error })
      return { user: null, error }
    } finally {
      set({ loading: false })
    }
  },

  login: async (email, password) => {
    try {
      set({ loading: true, error: null })
      const { user, error } = await authService.login(email, password)
      if (error) throw error
      set({ user })
      return { user, error: null }
    } catch (error) {
      set({ error })
      return { user: null, error }
    } finally {
      set({ loading: false })
    }
  },
  signInWithGoogle: async () => {
  try {
    set({ loading: true, error: null })

    const { data, error } = await authService.signInWithGoogle()

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    set({ error })
    return { data: null, error }
  } finally {
    set({ loading: false })
  }
},

  logout: async () => {
    try {
      set({ loading: true })
      const { error } = await authService.logout()
      if (error) throw error
      set({ user: null })
      return { error: null }
    } catch (error) {
      set({ error })
      return { error }
    } finally {
      set({ loading: false })
    }
  }
}))

export const usePostStore = create((set) => ({

  posts: [],
  loading: false,
  error: null,

  fetchPosts: async () => {

    try {

      set({
        loading: true,
        error: null
      })

      const { data, error } =
        await postService.getPosts()

      if (error) throw error

      set({
        posts: data || []
      })

    } catch (error) {

      set({ error })

    } finally {

      set({
        loading: false
      })

    }

  },
  deletePost: async (postId) => {

  const { error } =
    await postService.deletePost(postId)

  return { error }

},

updatePost: async (postId, message) => {

  const { data, error } =
    await postService.updatePost(
      postId,
      message
    )

  return {
    data,
    error
  }

},
fetchMyPosts: async (userId) => {

  try {

    console.log("USER ID:", userId)

    set({
      loading: true,
      error: null
    })

    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', {
        ascending: false
      })

    console.log("POSTS:", data)
    console.log("ERROR:", error)

    if (error) throw error

    set({
      posts: data || []
    })

  } catch (error) {

    console.error("FETCH POSTS ERROR:", error)

    set({
      error
    })

  } finally {

    set({
      loading: false
    })

  }

},

  createPost: async (postData) => {

    try {

      set({
        loading: true,
        error: null
      })

      const { data, error } =
        await postService.createPost(postData)

      if (error) throw error

      return {
        data,
        error: null
      }

    } catch (error) {

      set({ error })

      return {
        data: null,
        error
      }

    } finally {

      set({
        loading: false
      })

    }

  }

}))

export const useUserStore = create((set, get) => ({
  userProfile: null,
  subscription: null,
  loading: false,
  error: null,

  fetchSubscription: async (userId) => {
  try {
    set({ loading: true })

    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error) throw error

    set({ subscription: data })

    return { data, error: null }

  } catch (error) {
    return { data: null, error }
  } finally {
    set({ loading: false })
  }
},

 fetchUserProfile: async (userId) => {
  try {
    console.log("FETCHING USER:", userId)

    const { data, error } = await authService.getUserProfile(userId)

    console.log("USER DATA:", data)
    console.log("USER ERROR:", error)

    const { data: profileData, error: profileError } =
      await profileService.getProfile(userId)

    console.log("PROFILE DATA:", profileData)
    console.log("PROFILE ERROR:", profileError)

    set({
      userProfile: {
        ...data,
        ...profileData
      }
    })

  } catch (error) {
    console.error("FETCH PROFILE ERROR:", error)
  }
},

  updateProfile: async (userId, updates) => {
  try {
    set({ loading: true, error: null })

    const { data, error } =
      await userService.updateProfile(userId, updates)

    if (error) throw error

    set(state => ({
      userProfile: {
        ...state.userProfile,
        ...data
      }
    }))

    return { data, error: null }

  } catch (error) {
    set({ error })

    return {
      data: null,
      error
    }
  } finally {
    set({ loading: false })
  }
},

  uploadProfilePhoto: async (userId, file) => {
  try {
    set({ loading: true, error: null })

    const { photoUrl, error } =
      await userService.uploadProfilePhoto(userId, file)

    if (error) throw error

    set(state => ({
      userProfile: {
        ...state.userProfile,
        profile_picture: photoUrl
      }
    }))

    return {
      photoUrl,
      error: null
    }

  } catch (error) {
    set({ error })

    return {
      photoUrl: null,
      error
    }
  } finally {
    set({ loading: false })
  }
},

  updateSubscription: async (userId, plan) => {
    try {
      set({ loading: true, error: null })
      const { data, error } = await userService.updateSubscription(userId, plan)
      if (error) throw error
      set({ subscription: data })
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    } finally {
      set({ loading: false })
    }
  }
}))

export const useProfileStore = create((set) => ({
  profiles: [],
  currentProfile: null,
  loading: false,
  error: null,

  createOrUpdateProfile: async (userId, profileData) => {
    try {
      set({ loading: true, error: null })
      const { data, error } = await profileService.createOrUpdateProfile(userId, profileData)
      if (error) throw error
      set({ currentProfile: data })
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    } finally {
      set({ loading: false })
    }
  },

  file: async (userId) => {
    try {
      set({ loading: true, error: null })
      const { data, error } = await profileService.getProfile(userId)
      if (error) throw error
      set({ currentProfile: data })
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    } finally {
      set({ loading: false })
    }
  },

  fetchAllProfiles: async (excludeUserId) => {
    try {
      set({ loading: true, error: null })
      const { data, error } = await profileService.getAllProfiles(excludeUserId)
      if (error) throw error
      set({ profiles: data })
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    } finally {
      set({ loading: false })
    }
  }
}))

export const useMatchingStore = create((set) => ({
  matchRequests: [],
  connections: [],
  loading: false,
  error: null,

  sendMatchRequest: async (senderId, receiverId, message) => {
    try {
      set({ loading: true, error: null })
      const { data, error } = await matchingService.sendMatchRequest(senderId, receiverId, message)
      if (error) throw error
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    } finally {
      set({ loading: false })
    }
  },
fetchConnections: async (userId) => {
  try {
    set({
      loading: true
    })

    const { data, error } =
      await matchingService.getConnections(userId)

    if (error) throw error

    set({
      connections: data || []
    })

    return {
      data,
      error: null
    }

  } catch (error) {

    set({
      connections: []
    })

    return {
      data: null,
      error
    }

  } finally {

    set({
      loading: false
    })

  }
},

  acceptMatchRequest: async (requestId) => {
    try {
      set({ loading: true, error: null })
      const { data, error } = await matchingService.acceptMatchRequest(requestId)
      if (error) throw error
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    } finally {
      set({ loading: false })
    }
  },

 rejectMatchRequest: async (requestId) => {
  try {
    set({ loading: true, error: null })

    const { data, error } =
      await matchingService.rejectMatchRequest(requestId)

    if (error) throw error

    return { data, error: null }

  } catch (error) {

    set({ error })

    return { data: null, error }

  } finally {

    set({ loading: false })

  }
},

  fetchMatchRequests: async (userId) => {
    try {
      set({ loading: true, error: null })
      const { data, error } = await matchingService.getMatchRequests(userId)
      if (error) throw error
      set({ matchRequests: data || [] })
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    } finally {
      set({ loading: false })
    }
  },

  fetchConnections: async (userId) => {
    try {
      set({ loading: true, error: null })
      const { data, error } = await matchingService.getConnections(userId)
      if (error) throw error
      set({ connections: data || [] })
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    } finally {
      set({ loading: false })
    }
  }
}))

export const useChatStore = create((set) => ({
  chatRooms: [],
  messages: {},
  currentRoomId: null,
  loading: false,
  error: null,

  fetchChatRooms: async (userId) => {
    try {
      set({ loading: true, error: null })
      const { data, error } = await chatService.getUserChatRooms(userId)
      if (error) throw error
      set({ chatRooms: data || [] })
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    } finally {
      set({ loading: false })
    }
  },

  fetchMessages: async (roomId) => {
    try {
      set({ loading: true, error: null })
      const { data, error } = await chatService.getChatMessages(roomId)
      if (error) throw error
      set(state => ({
        messages: {
          ...state.messages,
          [roomId]: data || []
        }
      }))
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    } finally {
      set({ loading: false })
    }
  },

  sendMessage: async (roomId, senderId, message) => {
    try {
      set({ error: null })
      const { data, error } = await chatService.sendMessage(roomId, senderId, message)
      if (error) throw error
      
      // Update local messages
      set(state => ({
        messages: {
          ...state.messages,
          [roomId]: [...(state.messages[roomId] || []), data]
        }
      }))
      
      return { data, error: null }
    } catch (error) {
      set({ error })
      return { data: null, error }
    }
  },

  setCurrentRoom: (roomId) => set({ currentRoomId: roomId })
}))
