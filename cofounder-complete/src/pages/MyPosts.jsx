
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import React, {
  useEffect,
  useState
} from 'react'

import {
  useAuthStore,
  usePostStore
} from '../context/store'
import { postService } from '../config/supabase'

export default function MyPosts() {

  const navigate = useNavigate()

  const [comments, setComments] =
  useState({})

const [replies, setReplies] =
  useState({})

const [replyText, setReplyText] =
  useState({})
  const user =
    useAuthStore(state => state.user)


 const {
  posts,
  loading,
  fetchMyPosts,
  deletePost,
  updatePost
} = usePostStore()

useEffect(() => {

  if (user?.id) {
    fetchMyPosts(user.id)
  }

}, [user])

useEffect(() => {

  if (posts.length > 0) {
    loadComments()
  }

}, [posts])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Loading...
      </div>
    )
  }
  const handleDelete = async (postId) => {

  const confirmDelete =
    window.confirm(
      'Delete this post?'
    )

  if (!confirmDelete) return

  const { error } =
    await deletePost(postId)

  if (error) {

    toast.error('Delete failed')

    return
  }

  toast.success('Post deleted')

  fetchMyPosts(user.id)

}
const handleEdit = async (
  postId,
  currentMessage
) => {

  const newMessage =
    prompt(
      'Edit post',
      currentMessage
    )

  if (newMessage === null) return

  const { error } =
    await updatePost(
      postId,
      newMessage
    )

  if (error) {

    toast.error('Update failed')

    return
  }

  toast.success('Post updated')

  fetchMyPosts(user.id)

}
const loadComments = async () => {

  const commentMap = {}

  const replyMap = {}

  for (const post of posts) {

    const result =
      await postService.getComments(
        post.id
      )

    commentMap[post.id] =
      result.data || []

    for (
      const comment of
      result.data || []
    ) {

      const replyResult =
        await postService.getReplies(
          comment.id
        )

      replyMap[comment.id] =
        replyResult.data || []
    }
  }

  setComments(commentMap)

  setReplies(replyMap)
}

const handleReply = async (
  commentId
) => {

  const text =
    replyText[commentId]

  if (!text?.trim()) return

  await postService.addReply(
    commentId,
    user.id,
    text
  )

  const result =
    await postService.getReplies(
      commentId
    )

  setReplies(prev => ({
    ...prev,
    [commentId]:
      result.data || []
  }))

  setReplyText(prev => ({
    ...prev,
    [commentId]: ''
  }))

  toast.success(
    'Reply added'
  )
}

const handleHighlight =
  async (commentId) => {

    await postService
      .highlightComment(
        commentId
      )

    loadComments()

    toast.success(
      'Comment highlighted'
    )
}
  return (
    <div className="min-h-screen bg-dark text-white px-4 py-6 md:p-8">

      <div className="max-w-4xl mx-auto">

        <button
          onClick={() => navigate('/dashboard')}
          className="mb-6 px-4 py-2 bg-violet-600 rounded-lg"
        >
          ← Back
        </button>

        <h1 className="text-4xl font-bold mb-8">
          My Posts
        </h1>

        {posts.length === 0 && (
          <div className="text-center text-white/60">
            No Posts Yet
          </div>
        )}

        {posts.map(post => (

          <div
            key={post.id}
            className="bg-black/40 border border-white/10 rounded-xl p-5 mb-6"
          >

            {post.message && (
              <p className="mb-4">
                {post.message}
              </p>
            )}

            {post.media_type === 'image' &&
              post.media_url && (
                <img
                  src={post.media_url}
                  alt=""
                  className="w-full max-h-[500px] object-contain rounded-lg bg-black/20"
                />
            )}

         {post.media_type === 'video' && (
  <video
    controls
    className="w-full max-h-[500px] rounded-lg bg-black/20"
  >
    <source src={post.media_url} />
  </video>
)}

<p className="text-white/50 text-sm mt-4">
  {new Date(post.created_at).toLocaleString()}
</p>

{/* COMMENTS SECTION */}

<div className="mt-5">

  <h3 className="font-semibold mb-3">
    Comments
  </h3>

  {(comments[post.id] || []).map(comment => (

    <div
      key={comment.id}
      className={`p-3 rounded-lg mb-3 ${
        comment.is_highlighted
          ? 'bg-yellow-600/30 border border-yellow-400'
          : 'bg-black/30'
      }`}
    >

      <p>{comment.comment}</p>

      <div className="flex gap-2 mt-2">

        <button
          onClick={() =>
            handleHighlight(comment.id)
          }
          className="px-3 py-1 bg-yellow-600 rounded"
        >
          Highlight
        </button>

      </div>

      {(replies[comment.id] || []).map(reply => (

        <div
          key={reply.id}
          className="ml-5 mt-2 bg-black/20 p-2 rounded"
        >
          ↳ {reply.reply}
        </div>

      ))}

      <div className="flex gap-2 mt-3">

        <input
          type="text"
          placeholder="Reply..."
          value={
            replyText[comment.id] || ''
          }
          onChange={(e) =>
            setReplyText(prev => ({
              ...prev,
              [comment.id]: e.target.value
            }))
          }
          className="flex-1 px-3 py-2 rounded bg-black/40 border border-white/20"
        />

        <button
          onClick={() =>
            handleReply(comment.id)
          }
          className="px-4 py-2 bg-green-600 rounded"
        >
          Reply
        </button>

      </div>

    </div>

  ))}

</div>

<div className="flex gap-3 mt-4">

  <button
    onClick={() =>
      handleEdit(
        post.id,
        post.message
      )
    }
    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg"
  >
    Edit
  </button>

  <button
    onClick={() =>
      handleDelete(post.id)
    }
    className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
  >
    Delete
  </button>

</div>
          </div>

        ))}

      </div>

    </div>
  )
}