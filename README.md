# SkillBridge

SkillBridge is a peer-to-peer online learning platform that allows any individual to teach or learn any skill through live, interactive sessions.

## 🚀 Project Status
- **Phase 1: Foundation** - ✅ Completed
- **Phase 2: Core Discovery** - ✅ Completed
- **Phase 4: Social & Trust** - ✅ Completed
- **Phase 3: Payments & Sessions** - ✅ Completed
- **Phase 5: Future Enhancements** - ✅ Completed

## 🛠️ Tech Stack
- **Frontend**: React + Vite, Vanilla CSS (Premium Palette)
- **Backend**: Node.js + Express (for payments and messaging)
- **Database & Auth**: Firebase (Auth)
- **Video Calling**: Jitsi Meet (Embedded)
- **Whiteboard**: Tldraw (Collaborative)

## 📦 Features Completed

### Phase 1: Foundation
- **Project Scaffold**: React + Vite setup.
- **Design System**: Premium color palette (Soft Cream, Burgundy).
- **Authentication**: Firebase Auth integration (Login, Register).
- **Profile Setup**: Basic user profiling after registration.

### Phase 2: Core Discovery
- **Discover Page**: Search and filter tutors by skill and price.
- **Tutor Profiles**: View detailed profile of tutors.
- **Availability Display**: Selectable time slots for bookings.

### Phase 4: Social & Trust
- **In-App Messaging**: Real-time chat powered by the Node.js backend (Polling).
- **Chat Moderation**: Automated blocking of emails and phone numbers in chat.
- **Dashboards**: Basic role-based dashboard for Learners and Tutors.
- **Reviews & Ratings**: Display of tutor reviews on their profile.

### Phase 3: Payments & Sessions
- **Mock Payments**: Simulated Razorpay flow in frontend and backend.
- **Booking Confirmation**: Redirects to live session on successful payment.
- **Live Video Sessions**: Embedded Jitsi Meet video call page.

### Phase 5: Future Enhancements
- **Group Sessions**: Indicators on tutor profiles for group classes.
- **Interactive Whiteboard**: Split-screen session page with Jitsi Video and Tldraw Whiteboard.
- **AI Chat Bot**: Floating assistant available on all pages for guidance.

---

## 📖 How It Works

1. **Sign Up**: Create an account as a Learner or Tutor.
2. **Discover**: Search for tutors based on the skill you want to learn.
3. **Chat**: Message the tutor to discuss details (moderated to prevent payment bypass).
4. **Book & Pay**: Select a slot and pay (simulated in this MVP).
5. **Learn**: Join the live session page where you can see the tutor via video and draw on a shared whiteboard!
6. **Support**: Use the floating AI bot (🤖) in the bottom right for help anytime.

---

## 🏃‍♂️ How to Run Locally

1. Clone the repository.
2. Install dependencies: `npm install`
3. Create a `.env` file based on `.env.example` and fill in your Firebase credentials.
4. Start the backend server: `cd backend && node index.js`
5. Start the frontend dev server: `npm run dev`
