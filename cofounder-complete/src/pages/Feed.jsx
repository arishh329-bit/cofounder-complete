import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

import { useAuthStore } from '../context/store'
import { postService } from '../config/supabase'

export default function Feed() {

  const navigate = useNavigate()
  const { userId } = useParams()
  const [replies, setReplies] = useState({})

  const user =
    useAuthStore(state => state.user)

  const [posts, setPosts] =
    useState([])

  const [comments, setComments] =
    useState({})

  const [commentText, setCommentText] =
    useState({})

  const [loading, setLoading] =
    useState(true)

  useEffect(() => {
  if (user?.id) {
    loadFeed()
  }
}, [user, userId])

  const loadFeed = async () => {

    try {

      setLoading(true)

     const { data, error } =
  userId
    ? await postService.getFounderPosts(userId)
    : await postService.getFeedPosts(user.id)

      if (error) {
        console.error(error)
        return
      }

      setPosts(data || [])

      for (const post of data || []) {

  const result =
    await postService.getComments(post.id)

  const postComments =
    result.data || []

  setComments(prev => ({
    ...prev,
    [post.id]: postComments
  }))

  for (const comment of postComments) {

    const replyResult =
      await postService.getReplies(
        comment.id
      )

    setReplies(prev => ({
      ...prev,
      [comment.id]:
        replyResult.data || []
    }))
  }
}

    } catch (error) {

      console.error(error)

    } finally {

      setLoading(false)

    }
  }

 const handleComment = async (postId) => {

  const text = commentText[postId]
  if (!text?.trim()) return

  const { data, error } = await postService.addComment(
    postId,
    user.id,
    text
  )

  if (error) {
    toast.error('Comment failed')
    console.log(error)
    return
  }

  toast.success('Comment added')

  setCommentText(prev => ({
    ...prev,
    [postId]: ''
  }))

  const result = await postService.getComments(postId)

  setComments(prev => ({
    ...prev,
    [postId]: result.data || []
  }))
}

  if (loading) {

    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading Feed...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white px-4 py-6 md:p-8">

      <div className="max-w-4xl mx-auto">

        <button
          onClick={() =>
            navigate('/dashboard')
          }
          className="mb-6 px-4 py-2 bg-violet-600 rounded-lg"
        >
          ← Back
        </button>

        <h1 className="text-4xl font-bold mb-8">
          Feed
        </h1>

        {posts.length === 0 && (
          <div className="text-center text-white/60">
            No Posts Found
          </div>
        )}

        {posts.map(post => (

          <div
            key={post.id}
            className="bg-white/5 border border-white/10 rounded-xl p-5 mb-6"
          >
<div className="flex items-center gap-3 mb-4">

  <img
    src={
      post.users?.profile_picture ||
      'https://via.placeholder.com/50'
    }
    alt=""
    className="w-12 h-12 rounded-full object-cover"
  />

  <div>

    <h3 className="font-semibold text-lg">
      {post.users?.full_name}
    </h3>

  </div>

</div>
            {post.message && (
              <p className="mb-4">
                {post.message}
              </p>
            )}

            {post.media_type ===
              'image' &&
              post.media_url && (
                <img
                  src={post.media_url}
                  alt=""
                  className="w-full max-h-[500px] object-contain rounded-lg bg-black/20"
                />
            )}

            {post.media_type ===
              'video' &&
              post.media_url && (
                <video
                  controls
                  className="w-full max-h-[500px] rounded-lg bg-black/20"
                >
                  <source
                    src={post.media_url}
                  />
                </video>
            )}

            <p className="text-white/50 text-sm mt-3">
              {new Date(
                post.created_at
              ).toLocaleString()}
            </p>

            {/* COMMENTS */}

            <div className="mt-5">

              <h3 className="font-semibold mb-2">
                Comments
              </h3>

              {(comments[post.id] || [])
                .map(comment => (

               <div
  key={comment.id}
  className="bg-black/30 p-3 rounded-lg mb-2"
>

  <p>{comment.comment}</p>

  {(replies[comment.id] || [])
    .map(reply => (

    <div
      key={reply.id}
      className="ml-6 mt-2 p-2 rounded bg-violet-900/30 border border-violet-500/20"
    >
      <span className="text-violet-300">
        Post Owner Reply:
      </span>

      <p>{reply.reply}</p>
    </div>

  ))}

</div>

              ))}

              <div className="flex gap-2 mt-3">

                <input
                  type="text"
                  placeholder="Write comment..."
                  value={
                    commentText[
                      post.id
                    ] || ''
                  }
                  onChange={(e) =>
                    setCommentText(
                      prev => ({
                        ...prev,
                        [post.id]:
                          e.target.value
                      })
                    )
                  }
                  className="flex-1 px-3 py-2 rounded-lg bg-black/40 border border-white/20"
                />

                <button
                  onClick={() =>
                    handleComment(
                      post.id
                    )
                  }
                  className="px-4 py-2 bg-green-600 rounded-lg"
                >
                  Send
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}