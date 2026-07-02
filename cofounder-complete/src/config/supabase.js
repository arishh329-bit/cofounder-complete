import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase credentials. Check your .env file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Auth functions
export const authService = {
  // Sign up new user
  // Google Login
async signInWithGoogle() {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/dashboard'
      }
    })

    if (error) throw error

    return { data, error: null }
  } catch (error) {
    return { data: null, error }
  }
},
  async signup(email, password, fullName) {
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName
          }
        },
      })

      if (authError) throw authError

      // Create user profile
      const { error: profileError } = await supabase
        .from('users')
        .insert([{
          id: authData.user.id,
          full_name: fullName,
          email: email
        
        }])

      if (profileError) throw profileError

      return { user: authData.user, error: null }
    } catch (error) {
      return { user: null, error }
    }
  },
// Get current logged-in user
async getCurrentUser() {
  try {
    const {
      data: { user },
      error
    } = await supabase.auth.getUser()

    if (error) throw error

    return { user, error: null }
  } catch (error) {
    return { user: null, error }
  }
},
  // Login user
  async login(email, password) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) throw error
      return { user: data.user, error: null }
    } catch (error) {
      return { user: null, error }
    }
  },

  // Logout
  async logout() {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      return { error: null }
    } catch (error) {
      return { error }
    }
  },
// Get user profile
async getUserProfile(userId) {
  console.log("USER ID RECEIVED:", userId)

  try {
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single()

    console.log("USER DATA:", userData)

    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()

    console.log("PROFILE DATA:", profileData)

    return {
      data: {
        ...userData,
        ...(profileData || {})
      },
      error: null
    }
  } catch (error) {
    console.error(error)
    return { data: null, error }
  }
},

  // Get user profile

}
export const notificationService = {


  async getNotifications(userId) {


    const { data, error } =
      await supabase
      .from('notifications')
      .select('*')
      .eq(
        'user_id',
        userId
      )
      .order(
        'created_at',
        {
          ascending:false
        }
      )


    return {
      data,
      error
    }

  },


async createNotification(
  userId,
  title,
  type,
  referenceId = null
) {

  const {
    data: { user }
  } = await supabase.auth.getUser()

  console.log('AUTH USER:', user.id)

  console.log('INSERTING:', {
    user_id: userId,
    title,
    type,
    reference_id: referenceId,
    is_read: false
  })

  const { data, error } =
    await supabase
      .from('notifications')
      .insert([{
        user_id: userId,
        title,
        type,
        reference_id: referenceId,
        is_read: false
      }])
      .select()
      .single()

  console.log('NOTIFICATION DATA:', data)
  console.log('NOTIFICATION ERROR:', error)

  return { data, error }
},


  async markAsRead(id){


    const {data,error}=

    await supabase
    .from('notifications')
    .update({

      is_read:true

    })
    .eq(
      'id',
      id
    )

console.log('AUTH USER ID:', user.id)
console.log('NOTIFICATION RECEIVER:', userId)
    return {
      data,
      error
    }

  }



}

// User functions
export const userService = {
  // Update user profile
  async updateProfile(userId, updates) {
    try {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', userId)
        .select()
        .single()

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Upload profile photo
 async uploadProfilePhoto(userId, file) {
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${userId}-${Date.now()}.${fileExt}`
    const filePath = `profile-photos/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('profile-images')
      .upload(filePath, file, {
        upsert: true,
      })

    console.log('UPLOAD ERROR:', uploadError)

    if (uploadError) throw uploadError

    // Get public URL
    const { data } = supabase.storage
      .from('profile-images')
      .getPublicUrl(filePath)

    console.log('PUBLIC URL:', data.publicUrl)

    // Update user profile
    const { error: updateError } = await supabase
      .from('users')
      .update({
        profile_picture: data.publicUrl,
      })
      .eq('id', userId)

    console.log('UPDATE ERROR:', updateError)

    if (updateError) throw updateError

    return {
      photoUrl: data.publicUrl,
      error: null,
    }
  } catch (error) {
    console.error('FINAL ERROR:', error)

    return {
      photoUrl: null,
      error,
    }
  }
},
  // Create or update subscription
  async updateSubscription(userId, plan) {
    try {
      const planPrices = {
        free: 0,
        pro: 29,
        premium: 99
      }

      // Check if subscription exists
      const { data: existingSubscription } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('user_id', userId)
        .single()

      let result
      if (existingSubscription) {
        const { data, error } = await supabase
          .from('subscriptions')
          .update({ plan, amount: planPrices[plan] })
          .eq('user_id', userId)
          .select()
          .single()
        result = { data, error }
      } else {
        const { data, error } = await supabase
          .from('subscriptions')
          .insert([{
            user_id: userId,
            plan,
            amount: planPrices[plan],
            status: 'active'
          }])
          .select()
          .single()
        result = { data, error }
      }

      if (result.error) throw result.error
      return { data: result.data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }
}

// Profile functions
export const profileService = {
  // Create or update profile
  async createOrUpdateProfile(userId, profileData) {
    try {
      const { data: existing } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single()

      let result
      if (existing) {
        const { data, error } = await supabase
          .from('profiles')
          .update(profileData)
          .eq('user_id', userId)
          .select()
          .single()
        result = { data, error }
      } else {
        const { data, error } = await supabase
          .from('profiles')
          .insert([{ user_id: userId, ...profileData }])
          .select()
          .single()
        result = { data, error }
      }

      if (result.error) throw result.error
      return { data: result.data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Get profile
  async getProfile(userId) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Get all profiles for matching
  async getAllProfiles(excludeUserId) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select(`
          *,
          users:user_id(
            id,
            full_name,
            email,
            profile_picture
          )
        `)
        .neq('user_id', excludeUserId)

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }
}

// Matching functions
export const matchingService = {
  // Send match request
 async sendMatchRequest(senderId, receiverId, message = '') {
  try {

    const { data: existing } = await supabase
      .from('match_requests')
      .select('id,status')
      .eq('sender_id', senderId)
      .eq('receiver_id', receiverId)
      .maybeSingle()

    if (existing) {
      return {
        data: null,
        error: {
          message: 'Request already exists'
        }
      }
    }

    const { data, error } = await supabase
      .from('match_requests')
      .insert([{
        sender_id: senderId,
        receiver_id: receiverId,
        message
      }])
      .select()
      .single()

    if (error) throw error

    // ADD THIS BLOCK HERE
const { data: sender } =
await supabase
  .from('users')
  .select('full_name')
  .eq('id', senderId)
  .single()

await notificationService.createNotification(
  receiverId,
  `${sender.full_name} sent you a connection request`,
  'connection_request',
  data.id
)

    return {
      data,
      error: null
    }

  } catch (error) {

    return {
      data: null,
      error
    }

  }
},

  // Accept match request
  async acceptMatchRequest(requestId) {
    try {
      const { data: request, error: fetchError } = await supabase
        .from('match_requests')
        .select('*')
        .eq('id', requestId)
        .single()

      if (fetchError) throw fetchError

      // Update request status
      const { error: updateError } = await supabase
        .from('match_requests')
        .update({ status: 'Accepted' })
        .eq('id', requestId)

      if (updateError) throw updateError

      // Create connection
    // Check if connection already exists
const { data: existingConnection } = await supabase
  .from('connections')
  .select('id')
  .or(
    `and(user1_id.eq.${request.sender_id},user2_id.eq.${request.receiver_id}),and(user1_id.eq.${request.receiver_id},user2_id.eq.${request.sender_id})`
  )
  .maybeSingle()

let connection = existingConnection

// Create connection only if it doesn't exist
if (!existingConnection) {
  const { data: newConnection, error: connectionError } = await supabase
    .from('connections')
    .insert([{
      user1_id: request.sender_id,
      user2_id: request.receiver_id,
      matched_score: calculateMatchScore()
    }])
    .select()
    .single()

  if (connectionError) throw connectionError

  connection = newConnection
}

      // Create chat room
      const { data: chatRoom, error: chatError } = await supabase
        .from('chat_rooms')
        .insert([{
          user1_id: request.sender_id,
          user2_id: request.receiver_id
        }])
        .select()
        .single()

      if (chatError) throw chatError

      return { data: { connection, chatRoom }, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Reject match request
  async rejectMatchRequest(requestId) {
    try {
      const { data, error } = await supabase
        .from('match_requests')
        .update({ status: 'Rejected' })
        .eq('id', requestId)
        .select()
        .single()

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Get match requests
  async getMatchRequests(userId) {
  try {
    const { data, error } = await supabase
      .from('match_requests')
      .select(`
        *,
        sender:sender_id(
          id,
          full_name,
          profile_picture
        )
      `)
      .eq('receiver_id', userId)
      .eq('status', 'Pending') // ADD THIS LINE
      .order('created_at', { ascending: false })

    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error }
  }
},
  // Get connections
  async getConnections(userId) {
    const { data, error } = await supabase
      .from('connections')
      .select(`
        id,
        user1_id,
        user2_id,

        user1:users!connections_user1_id_fkey(
          id,
          full_name,
          profile_picture,
          profiles(
            headline,
            location,
            experience_years,
            startup_idea
          )
        ),

        user2:users!connections_user2_id_fkey(
          id,
          full_name,
          profile_picture,
          profiles(
            headline,
            location,
            experience_years,
            startup_idea
          )
        )
      `)
      .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)

    return { data, error }
  }
}


export const postService = {

 async createPost(postData) {
  try {

    const { data, error } = await supabase
      .from('posts')
      .insert([postData])
      .select()
      .single()

    if (error) throw error

    // GET ALL CONNECTIONS OF POST OWNER
    const { data: connections } =
      await supabase
        .from('connections')
        .select('*')
        .or(
          `user1_id.eq.${postData.user_id},user2_id.eq.${postData.user_id}`
        )

    // SEND NOTIFICATION TO ALL CONNECTIONS
    connections?.forEach(async (connection) => {

      const receiverId =
        connection.user1_id === postData.user_id
          ? connection.user2_id
          : connection.user1_id

   await notificationService.createNotification(
  receiverId,
  `New post: "${postData.message}"`,
  'new_post',
  data.id
)

    })

    return {
      data,
      error: null
    }

  } catch (error) {

    return {
      data: null,
      error
    }

  }
},

  async highlightComment(commentId) {

  const { data, error } =
    await supabase
      .from('comments')
      .update({
        is_highlighted: true
      })
      .eq('id', commentId)

  return { data, error }
},
async addReply(commentId, userId, reply) {

  const { data, error } =
    await supabase
      .from('comment_replies')
      .insert([{
        comment_id: commentId,
        user_id: userId,
        reply
      }])
      .select()
      .single()

  if (error) {
    return { data: null, error }
  }

  // GET COMMENT OWNER
  const { data: comment } =
    await supabase
      .from('comments')
      .select('user_id')
      .eq('id', commentId)
      .single()

  // SEND NOTIFICATION
  if (
    comment &&
    comment.user_id !== userId
  ) {

    await notificationService.createNotification(
  comment.user_id,
  'Someone replied to your comment',
  'reply',
  commentId
)

  }

  return {
    data,
    error: null
  }
},
async getReplies(commentId) {

  const { data, error } =
    await supabase
      .from('comment_replies')
      .select('*')
      .eq('comment_id', commentId)
      .order('created_at', {
        ascending: true
      })

  return { data, error }
},
async deletePost(postId) {
  try {

    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', postId)

    if (error) throw error

    return { error: null }

  } catch (error) {

    return { error }

  }
},
async getFeedPosts(userId) {

  try {

    const { data: connections, error: connectionError } =
      await supabase
        .from('connections')
        .select('*')
        .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)

    if (connectionError) throw connectionError

    const connectedIds = []

    connections?.forEach(connection => {

      if (connection.user1_id === userId) {
        connectedIds.push(connection.user2_id)
      }

      if (connection.user2_id === userId) {
        connectedIds.push(connection.user1_id)
      }

    })

    if (connectedIds.length === 0) {
      return {
        data: [],
        error: null
      }
    }

    const { data, error } =
      await supabase
        .from('posts')
        .select(`
          *,
          users:user_id (
            id,
            full_name,
            profile_picture
          )
        `)
        .in('user_id', connectedIds)
        .order('created_at', {
          ascending: false
        })

    if (error) throw error

    return {
      data,
      error: null
    }

  } catch (error) {

    return {
      data: [],
      error
    }

  }
},
async getFounderPosts(founderId) {
  try {

    const { data, error } = await supabase
      .from('posts')
      .select(`
        *,
        users:user_id(
          id,
          full_name,
          profile_picture
        )
      `)
      .eq('user_id', founderId)
      .order('created_at', {
        ascending: false
      })

    if (error) throw error

    return {
      data,
      error: null
    }

  } catch (error) {

    return {
      data: [],
      error
    }

  }
},
async addComment(postId, userId, comment) {

  const { data, error } =
    await supabase
      .from('comments')
      .insert([{
        post_id: postId,
        user_id: userId,
        comment
      }])
      .select()
      .single()

  if (error) {
    return { data: null, error }
  }

  // GET POST OWNER
  const { data: post } =
    await supabase
      .from('posts')
      .select('user_id')
      .eq('id', postId)
      .single()

  // SEND NOTIFICATION TO POST OWNER
  if (
    post &&
    post.user_id !== userId
  ) {

   const notify =
 await notificationService.createNotification(
  post.user_id,
  `New comment: "${comment}"`,
  'comment',
  postId
)

console.log(
  'NOTIFICATION RESULT:',
  notify
)

  }

  return { data, error: null }
},

async getComments(postId) {

  const { data, error } =
    await supabase
      .from('comments')
      .select('*')
      .eq('post_id', postId)
      .order('created_at', {
        ascending: true
      })

  return { data, error }
},

async updatePost(postId, message) {
  try {

    const { data, error } = await supabase
      .from('posts')
      .update({
        message
      })
      .eq('id', postId)
      .select()
      .single()

    if (error) throw error

    return {
      data,
      error: null
    }

  } catch (error) {

    return {
      data: null,
      error
    }

  }
},
  async getPosts() {
    try {

      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          users:user_id(
            id,
            full_name,
            profile_picture
          )
        `)
        .order('created_at', {
          ascending: false
        })

      if (error) throw error

      return { data, error: null }

    } catch (error) {

      return { data: null, error }

    }
  },

  async uploadMedia(file) {

    try {

      const fileName =
        `${Date.now()}-${file.name}`

      const { error } =
        await supabase.storage
          .from('posts')
          .upload(fileName, file)

      if (error) throw error

      const { data } =
        supabase.storage
          .from('posts')
          .getPublicUrl(fileName)

      return {
        mediaUrl: data.publicUrl,
        error: null
      }

    } catch (error) {

      return {
        mediaUrl: null,
        error
      }

    }
  }

}

// Chat functions
export const chatService = {
  // Send message
 async sendMessage(roomId, senderId, message) {


const {data,error}=

await supabase
.from('messages')
.insert([{

room_id:roomId,

sender_id:senderId,

message,

message_type:'text'

}])
.select()
.single()



if(error)

return {
data:null,
error
}



const {data:room}=

await supabase
.from('chat_rooms')
.select('*')
.eq(
'id',
roomId
)
.single()



const receiverId =

room.user1_id === senderId

?

room.user2_id

:

room.user1_id



await notificationService.createNotification(
  receiverId,
  `New message: "${message}"`,
  'chat',
  roomId
)



return {

data,

error:null

}


},
async highlightComment(commentId) {

  const { data, error } =
    await supabase
      .from('comments')
      .update({
        is_highlighted: true
      })
      .eq('id', commentId)

  return { data, error }
},
  // Get chat room messages
  async getChatMessages(roomId) {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select(`
          *,
          sender:sender_id(
            id,
            full_name,
            profile_picture
          )
        `)
        .eq('room_id', roomId)
        .order('created_at', { ascending: true })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Get or create chat room
  async getOrCreateChatRoom(user1Id, user2Id) {
    try {
      // Try to find existing room
      const { data: existing, error: findError } = await supabase
        .from('chat_rooms')
        .select('*')
        .or(`and(user1_id.eq.${user1Id},user2_id.eq.${user2Id}),and(user1_id.eq.${user2Id},user2_id.eq.${user1Id})`)
        .maybeSingle()

      if (existing) {
        return { data: existing, error: null }
      }

      // Create new room
      const { data, error } = await supabase
        .from('chat_rooms')
        .insert([{
          user1_id: user1Id,
          user2_id: user2Id
        }])
        .select()
        .single()

      if (error && error.code !== 'PGRST116') throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  },

  // Get chat rooms for user
  async getUserChatRooms(userId) {
    try {
      const { data, error } = await supabase
        .from('chat_rooms')
        .select(`
          *,
          user1:user1_id(
            id,
            full_name,
            profile_picture
          ),
          user2:user2_id(
            id,
            full_name,
            profile_picture
          )
        `)
        .or(`user1_id.eq.${userId},user2_id.eq.${userId}`)
        .order('created_at', { ascending: false })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }
}

// Payment functions
export const paymentService = {
  // Create payment intent
  async createPaymentIntent(userId, amount, messageRoomId) {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/create-payment-intent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          amount,
          messageRoomId
        })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message)

      return { clientSecret: data.clientSecret, error: null }
    } catch (error) {
      return { clientSecret: null, error }
    }
  },

  // Verify payment
  async verifyPayment(paymentIntentId) {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/verify-payment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ paymentIntentId })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message)

      return { success: data.success, error: null }
    } catch (error) {
      return { success: false, error }
    }
  },

  // Record payment
  async recordPayment(userId, recipientId, roomId, amount) {
    try {
      const { data, error } = await supabase
        .from('payments')
        .insert([{
          sender_id: userId,
          recipient_id: recipientId,
          room_id: roomId,
          amount,
          status: 'completed'
        }])
        .select()
        .single()

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      return { data: null, error }
    }
  }
}

// Utility function to calculate matching score
export function calculateMatchScore(myProfile, otherProfile) {
  let score = 0

  const normalize = (text = '') =>
    text.toLowerCase().replace(/\s+/g, ' ').trim()

  const myRole = normalize(myProfile?.headline)
  const otherRole = normalize(otherProfile?.headline)

  // Role match
  if (
    (myRole.includes('frontend') && otherRole.includes('backend')) ||
    (myRole.includes('backend') && otherRole.includes('frontend'))
  ) {
    score += 30
  } else if (myRole === otherRole) {
    score += 20
  }

  if (
    myRole.includes('full stack') ||
    otherRole.includes('full stack')
  ) {
    score += 15
  }

  // Startup idea
  if (otherProfile?.startup_idea?.trim()) {
    score += 15
  }

  // Location match
  if (
    myProfile?.location &&
    otherProfile?.location &&
    normalize(myProfile.location) === normalize(otherProfile.location)
  ) {
    score += 10
  }

  // Experience gap
  const diff = Math.abs(
    (myProfile?.experience_years || 0) -
    (otherProfile?.experience_years || 0)
  )

  if (diff <= 2) score += 10

  return Math.min(score, 100) / 100
}
// Real-time subscription
export const realtimeService = {
  // Subscribe to message updates
  subscribeToMessages(roomId, callback) {
    return supabase
      .channel(`messages:${roomId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `room_id=eq.${roomId}`
      }, (payload) => {
        callback(payload.new)
      })
      .subscribe()
  },

  // Subscribe to match requests
  subscribeToMatchRequests(userId, callback) {
    return supabase
      .channel(`match_requests:${userId}`)
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'match_requests',
        filter: `receiver_id=eq.${userId}`
      }, (payload) => {
        callback(payload.new)
      })
      .subscribe()
  }
}
