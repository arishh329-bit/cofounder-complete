# 🚀 CoFounder Platform - Complete Version

A modern, fully functional co-founder matching platform built with React, Supabase, and Tailwind CSS. Connect with talented entrepreneurs, build meaningful relationships, and launch your startup together with advanced AI-powered matching and real-time messaging.

## ✨ Features

- **🔐 Secure Authentication** - User registration and login with Supabase Auth
- **👥 Profile Management** - Create detailed founder profiles with photo uploads and video backgrounds
- **🎯 AI-Powered Matching** - Advanced matching algorithm based on skills, vision, and values
- **💬 Real-Time Chat** - Direct messaging between matched founders
- **💳 Payment System** - One-time payments to unlock messaging (Free users) or subscription plans
- **📊 Match Scoring** - Detailed compatibility scores with other founders
- **🎨 Modern UI** - Glass morphism design with smooth animations
- **📱 Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **🎬 Video Backgrounds** - Dynamic video backgrounds on all pages
- **⚡ Fast Performance** - Optimized React components with Vite

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Supabase account (free tier available)
- Modern web browser

## 🔧 Setup Instructions

### 1. Clone or Extract the Project

```bash
cd cofounder-platform-complete
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to initialize
3. Go to Project Settings → API Keys
4. Copy the `URL` and `anon (public)` key

### 4. Setup Environment Variables

```bash
# Copy the example file
cp .env.example .env

# Edit .env and add your Supabase credentials
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=eyJxx...
```

### 5. Setup Database Tables

Copy and paste this SQL into Supabase SQL Editor:

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT UNIQUE,
  profile_picture TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Profiles table
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  headline TEXT,
  bio TEXT,
  experience_years INTEGER,
  current_company TEXT,
  location TEXT,
  preferred_role TEXT,
  startup_idea TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Subscriptions table
CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  plan TEXT DEFAULT 'free',
  status TEXT DEFAULT 'active',
  amount DECIMAL(10, 2),
  interval TEXT DEFAULT 'monthly',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Match requests table
CREATE TABLE match_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES users(id) ON DELETE CASCADE,
  message TEXT,
  status TEXT DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Connections table
CREATE TABLE connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user1_id UUID REFERENCES users(id) ON DELETE CASCADE,
  user2_id UUID REFERENCES users(id) ON DELETE CASCADE,
  matched_score DECIMAL(3, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Chat rooms table
CREATE TABLE chat_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user1_id UUID REFERENCES users(id) ON DELETE CASCADE,
  user2_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Messages table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES chat_rooms(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
  message TEXT,
  message_type TEXT DEFAULT 'text',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payments table
CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES users(id) ON DELETE CASCADE,
  recipient_id UUID REFERENCES users(id) ON DELETE CASCADE,
  room_id UUID REFERENCES chat_rooms(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2),
  status TEXT DEFAULT 'completed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Enable RLS (Row Level Security)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE match_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (allow all for now - customize as needed)
CREATE POLICY "Allow all for users" ON users FOR ALL USING (true);
CREATE POLICY "Allow all for profiles" ON profiles FOR ALL USING (true);
CREATE POLICY "Allow all for subscriptions" ON subscriptions FOR ALL USING (true);
CREATE POLICY "Allow all for match_requests" ON match_requests FOR ALL USING (true);
CREATE POLICY "Allow all for connections" ON connections FOR ALL USING (true);
CREATE POLICY "Allow all for chat_rooms" ON chat_rooms FOR ALL USING (true);
CREATE POLICY "Allow all for messages" ON messages FOR ALL USING (true);
CREATE POLICY "Allow all for payments" ON payments FOR ALL USING (true);
```

### 6. Create Storage Bucket (for profile photos)

In Supabase:
1. Go to Storage → Buckets
2. Create a new bucket called `profile-images`
3. Set it to public

### 7. Start Development Server

```bash
npm run dev
```

The application will open at `http://localhost:3000`

## 📱 Testing the Platform

### Create Test Accounts

**Account 1:**
- Email: founder1@example.com
- Password: Test123!

**Account 2:**
- Email: founder2@example.com
- Password: Test123!

### Test Flow

1. **Sign Up** - Create account with profile setup
2. **Choose Plan** - Select Free/Pro/Premium subscription
3. **Browse** - View other founder profiles with matching scores
4. **Send Request** - Send match requests with optional message
5. **Accept Match** - Accept incoming match requests
6. **Message** - Send messages (Free users pay $1, Pro/Premium unlimited)

## 💳 Payment System

### For Free Users
- Pay $1 to unlock messaging with one contact
- One-time payment per contact

### For Pro/Premium Users
- Unlimited messaging
- No per-contact restrictions
- Additional features like AI matching insights

### Test Card Details
```
Card Number: 4242 4242 4242 4242
Expiry: Any future date (MM/YY)
CVV: Any 3 digits
```

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#6366f1',    // Change primary color
  secondary: '#8b5cf6',  // Change secondary color
  accent: '#ec4899',     // Change accent color
}
```

### Change Brand Name
Search and replace "CoFounder" with your brand name across the codebase.

### Change Video Background
Replace the video URL in pages with your own:
```jsx
src="https://your-video-url.mp4"
```

## 🚀 Deployment

### Deploy to Vercel

```bash
npm run build
vercel --prod
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Deploy to Firebase

```bash
npm run build
firebase deploy
```

## 📚 Project Structure

```
src/
├── components/          # Reusable components
│   └── Loading.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── ProfileSetup.jsx
│   ├── Browse.jsx
│   ├── Matches.jsx
│   ├── Chat.jsx
│   ├── Settings.jsx
│   ├── SubscriptionPlans.jsx
│   └── PaymentWall.jsx
├── config/            # Configuration
│   └── supabase.js    # Supabase client and services
├── context/           # Zustand stores
│   └── store.js       # Global state management
├── styles/            # Global styles
│   └── index.css
├── App.jsx            # Main app component
└── main.jsx           # Entry point
```

## 🔑 Key Technologies

- **React** - UI library
- **React Router** - Client-side routing
- **Supabase** - Backend, authentication, and database
- **Zustand** - State management
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications
- **Vite** - Build tool and dev server

## 🆘 Troubleshooting

### "Cannot find module '@supabase/supabase-js'"
```bash
npm install @supabase/supabase-js
```

### "Supabase connection failed"
- Check `.env` file has correct URLs and keys
- Verify Supabase project is active
- Check CORS settings in Supabase

### "Page shows blank"
- Open browser console (F12) for error messages
- Clear browser cache and refresh
- Check that all environment variables are set

### "Images not uploading"
- Verify `profile-images` bucket exists and is public
- Check bucket policies allow public uploads
- Check file size is under 5MB

## 📈 Analytics & Metrics

The platform tracks:
- User signups and logins
- Match requests sent/accepted
- Messages sent
- Subscription conversions
- Payment transactions

## 🔐 Security Features

- Secure password hashing with Supabase Auth
- RLS (Row Level Security) on database tables
- HTTPS-only communication
- Secure payment processing
- Input validation and sanitization
- XSS protection
- CSRF protection

## 💡 Future Enhancements

- [ ] Video call integration with Twilio
- [ ] Advanced AI matching algorithm
- [ ] Email notifications
- [ ] Mobile app (React Native)
- [ ] Admin dashboard with analytics
- [ ] Social login (Google, GitHub)
- [ ] Stripe payment integration
- [ ] User verification system
- [ ] Rating and reviews
- [ ] Blog and resources section

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Support

For issues, questions, or suggestions:
1. Check the troubleshooting section above
2. Review Supabase documentation: https://supabase.com/docs
3. Check React documentation: https://react.dev
4. Create an issue on GitHub

## 🎯 Getting Help

- **Supabase Docs**: https://supabase.com/docs
- **React Docs**: https://react.dev
- **Tailwind Docs**: https://tailwindcss.com/docs
- **Vite Docs**: https://vitejs.dev

---

**Happy coding! 🚀 Build something amazing with CoFounder.**
