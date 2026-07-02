import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore, useUserStore } from '../context/store'
import { Check, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import { motion } from 'framer-motion'

const plans = [
  {
    name: 'Free',
    price: 0,
    description: 'Perfect for getting started',
    features: [
      '5 matches per month',
      'Basic profile',
      'View other profiles',
      'Limited messaging',
      'Community access'
    ],
    cta: 'Get Started'
  },
  {
    name: 'Pro',
    price: 29,
    description: 'Most popular plan',
    features: [
      'Unlimited matches',
      'Advanced profile',
      'AI-powered matching',
      'Unlimited messaging',
      'Priority support',
      'Analytics dashboard'
    ],
    cta: 'Upgrade to Pro',
    popular: true
  },
  {
    name: 'Premium',
    price: 99,
    description: 'For serious founders',
    features: [
      'Everything in Pro',
      'Premium match insights',
      'Video call integration',
      'Advanced analytics',
      'Featured profile',
      'Direct 1-on-1 coaching',
      'Exclusive community events'
    ],
    cta: 'Upgrade to Premium',
    premium: true
  }
]

export default function SubscriptionPlans() {
  const navigate = useNavigate()
  const user = useAuthStore(state => state.user)
  const { subscription, updateSubscription, loading } = useUserStore()

  useEffect(() => {
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])

  const handleSelectPlan = async (planName) => {
    try {
      const planKey = planName.toLowerCase()
      const { error } = await updateSubscription(user.id, planKey)
      
      if (error) {
        toast.error('Failed to update subscription')
        return
      }

      toast.success(`Upgraded to ${planName}!`)
      navigate('/browse')
    } catch (err) {
      toast.error('An error occurred')
    }
  }

  return (
    <div className="min-h-screen bg-dark text-light relative overflow-hidden py-12">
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
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Choose Your Plan
            </h1>
            <p className="text-light/60 text-lg max-w-2xl mx-auto">
              Unlock unlimited matching and messaging to find your perfect co-founder
            </p>
          </motion.div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {plans.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative rounded-3xl p-8 backdrop-blur-xl border transition transform hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-primary/20 to-accent/20 border-primary/50 shadow-2xl shadow-primary/20'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-accent px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                      <Zap size={16} />
                      Most Popular
                    </span>
                  </div>
                )}

                {plan.premium && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-accent to-secondary px-4 py-1 rounded-full text-sm font-semibold">
                      Best Value
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-light/60 text-sm">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <div className="text-4xl font-bold">
                    ${plan.price}
                    <span className="text-lg text-light/60">/month</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-light/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSelectPlan(plan.name)}
                  disabled={loading}
                  className={`w-full py-3 rounded-xl font-semibold transition ${
                    plan.popular || plan.premium
                      ? 'bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/50'
                      : 'border border-white/20 hover:bg-white/5'
                  } disabled:opacity-50`}
                >
                  {loading ? 'Processing...' : plan.cta}
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* Comparison Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-3xl p-8 overflow-x-auto"
          >
            <h3 className="text-2xl font-bold mb-6">Full Comparison</h3>
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 font-semibold">Feature</th>
                  {plans.map(plan => (
                    <th key={plan.name} className="text-center py-4 px-4 font-semibold">{plan.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  'Matches per month',
                  'Profile visibility',
                  'AI matching',
                  'Messaging',
                  'Video calls',
                  'Analytics',
                  'Support'
                ].map((feature, idx) => (
                  <tr key={idx} className="border-b border-white/10">
                    <td className="py-4 px-4">{feature}</td>
                    <td className="text-center py-4 px-4">
                      {idx === 0 ? '5' : idx <= 1 ? '✓' : idx <= 2 ? '✓' : idx <= 3 ? '✓' : '✗'}
                    </td>
                    <td className="text-center py-4 px-4 text-primary font-semibold">✓</td>
                    <td className="text-center py-4 px-4 text-accent font-semibold">✓</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16"
          >
            <h3 className="text-2xl font-bold text-center mb-8">Frequently Asked Questions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { q: 'Can I change my plan?', a: 'Yes, you can upgrade or downgrade your plan anytime.' },
                { q: 'Is there a contract?', a: 'No, all plans are month-to-month and can be cancelled anytime.' },
                { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and bank transfers.' },
                { q: 'Can I get a refund?', a: 'Yes, we offer a 30-day money-back guarantee.' }
              ].map((item, idx) => (
                <div key={idx} className="backdrop-blur-xl border border-white/10 bg-white/5 rounded-2xl p-6">
                  <h4 className="font-semibold mb-2">{item.q}</h4>
                  <p className="text-light/60">{item.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
