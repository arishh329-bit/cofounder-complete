import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

import { useAuthStore, usePostStore } from '../context/store'
import { postService } from '../config/supabase'

export default function CreatePost() {
  const navigate = useNavigate()

  const user = useAuthStore(state => state.user)

  const { createPost } = usePostStore()

  const [message, setMessage] = useState('')
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)

  const handlePost = async () => {
  try {
    if (!message.trim() && !file) {
      toast.error('Add a message or media')
      return
    }

    setLoading(true)

    let mediaUrl = null
    let mediaType = null

if (file) {
  const result = await postService.uploadMedia(file)

  console.log('UPLOAD RESULT:', result)

  if (result.error) {
    console.error('UPLOAD ERROR:', result.error)
    toast.error(result.error.message || 'Media upload failed')
    return
  }

  mediaUrl = result.mediaUrl

  mediaType = file.type.startsWith('video/')
    ? 'video'
    : 'image'
}

    const result = await createPost({
      user_id: user.id,
      message,
      media_url: mediaUrl,
      media_type: mediaType
    })

    console.log('POST RESULT:', result)

    if (result.error) {
      toast.error('Failed to create post')
      return
    }

    toast.success('Post created successfully')

    setMessage('')
    setFile(null)

    navigate('/dashboard')

  } catch (error) {
    console.error('HANDLE POST ERROR:', error)
    toast.error('Something went wrong')
  } finally {
    setLoading(false)
  }
}

  return (
    <div className="min-h-screen bg-dark text-white px-4 py-6 md:p-8">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
  Create Post
</h1>

<button
  onClick={() => navigate('/dashboard')}
  className="mb-6 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg"
>
  ← Back to Dashboard
</button>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full h-40 p-4 rounded-lg bg-black/40 border border-white/20 resize-none"
        />

        <div className="mt-6">
          <input
            type="file"
            accept="image/*,video/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full"
          />
        </div>

        {file && (
          <div className="mt-4 p-3 rounded-lg bg-black/30">
            Selected:
            <span className="ml-2 font-semibold">
              {file.name}
            </span>
          </div>
        )}

        <button
          onClick={handlePost}
          disabled={loading}
          className="mt-6 px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-lg font-semibold disabled:opacity-50"
        >
          {loading ? 'Publishing...' : 'Publish Post'}
        </button>

      </div>
    </div>
  )
}