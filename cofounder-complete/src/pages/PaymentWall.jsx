import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuthStore, useUserStore } from '../context/store'
import { Lock, CreditCard, ArrowLeft, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

export default function PaymentWall() {
  const navigate = useNavigate()
  const { roomId } = useParams()
  const user = useAuthStore(state => state.user)
  const { updateSubscription, loading } = useUserStore()

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  })
  const [processing, setProcessing] = useState(false)

  const handlePayment = async (e) => {
    e.preventDefault()

    if (!cardDetails.cardNumber || !cardDetails.expiryDate || !cardDetails.cvv) {
      toast.error('Please fill all card details')
      return
    }

    if (cardDetails.cardNumber.length !== 16) {
      toast.error('Invalid card number')
      return
    }

    try {
      setProcessing(true)

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))

      // In production, this would call your backend to process the payment
      toast.success('Payment successful! Messaging unlocked.')
      navigate(`/chat/${roomId}`)
    } catch (err) {
      toast.error('Payment failed. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  const handleUpgradeToPro = async () => {
    try {
      const { error } = await updateSubscription(user.id, 'pro')
      if (error) {
        toast.error('Failed to upgrade')
        return
      }
      toast.success('Upgraded to Pro!')
      navigate(`/chat/${roomId}`)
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

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl w-full"
        >
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-light/60 hover:text-light mb-8 transition"
          >
            <ArrowLeft size={20} />
            Go Back
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Payment Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-3xl p-8"
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <Lock size={24} className="text-primary" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Unlock Messaging</h2>
                  <p className="text-light/60 text-sm">One-time payment</p>
                </div>
              </div>

              <form onSubmit={handlePayment} className="space-y-6">
                {/* Price Display */}
                <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl text-center">
                  <p className="text-light/60 text-sm mb-2">One-time access</p>
                  <div className="text-4xl font-bold text-primary">
                    $1.00
                  </div>
                  <p className="text-light/60 text-xs mt-2">Send unlimited messages to this contact</p>
                </div>

                {/* Card Number */}
                <div>
                  <label className="block text-sm font-semibold mb-2">Card Number</label>
                  <input
                    type="text"
                    maxLength="16"
                    value={cardDetails.cardNumber}
                    onChange={(e) => setCardDetails({
                      ...cardDetails,
                      cardNumber: e.target.value.replace(/\D/g, '')
                    })}
                    placeholder="1234 5678 9012 3456"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition font-mono"
                  />
                </div>

                {/* Expiry & CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Expiry Date</label>
                    <input
                      type="text"
                      maxLength="5"
                      placeholder="MM/YY"
                      value={cardDetails.expiryDate}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, '')
                        if (val.length >= 2) {
                          val = val.slice(0, 2) + '/' + val.slice(2, 4)
                        }
                        setCardDetails({ ...cardDetails, expiryDate: val })
                      }}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">CVV</label>
                    <input
                      type="text"
                      maxLength="3"
                      placeholder="123"
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({
                        ...cardDetails,
                        cvv: e.target.value.replace(/\D/g, '')
                      })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition font-mono"
                    />
                  </div>
                </div>

                {/* Security Info */}
                <p className="text-xs text-light/50 flex items-center gap-2">
                  <CreditCard size={14} />
                  Your payment is secure and encrypted
                </p>

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={processing}
                  className="w-full bg-gradient-to-r from-primary to-accent py-3 rounded-xl font-semibold hover:shadow-lg hover:shadow-primary/50 transition disabled:opacity-50"
                >
                  {processing ? 'Processing...' : 'Pay $1.00'}
                </motion.button>
              </form>
            </motion.div>

            {/* Upgrade Option */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-6 flex flex-col"
            >
              {/* Pro Plan Card */}
              <div className="backdrop-blur-xl border border-accent/30 bg-gradient-to-br from-accent/10 to-primary/10 rounded-3xl p-8 flex-1 flex flex-col">
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">Go Pro Instead</h3>
                  <p className="text-light/60">Unlock everything for just a month</p>
                </div>

                <div className="mb-8 flex-1">
                  <div className="text-4xl font-bold text-primary mb-4">
                    $29<span className="text-lg text-light/60">/month</span>
                  </div>

                  <ul className="space-y-3">
                    <li className="flex items-center gap-3">
                      <CheckCircle size={20} className="text-primary flex-shrink-0" />
                      <span>Unlimited messaging</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle size={20} className="text-primary flex-shrink-0" />
                      <span>Unlimited matches</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle size={20} className="text-primary flex-shrink-0" />
                      <span>AI-powered matching</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle size={20} className="text-primary flex-shrink-0" />
                      <span>Priority support</span>
                    </li>
                  </ul>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleUpgradeToPro}
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 py-3 rounded-xl font-semibold transition disabled:opacity-50"
                >
                  {loading ? 'Upgrading...' : 'Upgrade to Pro'}
                </motion.button>
              </div>

              {/* Features */}
              <div className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-3xl p-6">
                <h4 className="font-semibold mb-4">Why upgrade?</h4>
                <ul className="space-y-2 text-light/70 text-sm">
                  <li>• Cancel anytime</li>
                  <li>• No hidden fees</li>
                  <li>• 30-day money-back guarantee</li>
                  <li>• Dedicated support team</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
