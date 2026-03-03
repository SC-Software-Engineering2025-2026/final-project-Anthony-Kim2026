# Quick Start Guide - TripSync

## 🚀 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Backend Server (Terminal 1)
```bash
cd server
node server.js
```
Server runs on http://localhost:5000

### 3. Start the React App (Terminal 2)
```bash
npm run dev
```
App runs on http://localhost:5173

### 4. Open in Browser
Visit: **http://localhost:5173**

---

## ✨ Try These Features

### Create Your First Trip (No Auth Required)
1. Click "Create a Trip" on home page
2. Enter your name and click "Join Group"
3. Set destination (e.g., "San Diego, CA")
4. Click "Edit Preferences" next to your name
5. Add budget and dates, then Save

### Invite Friends
1. In Lobby, scroll to "Invite Friends" section
2. Copy the shareable link
3. Send to friends (they can join without auth!)

### Vote on Options
1. Go to "Results & Vote" page
2. Browse Hotels and Restaurants tabs
3. Click 👍 Yes or 👎 No on options you like
4. See real-time vote tallies

### View Trip Summary
1. Once you've voted on a few options
2. Click "🏆 View Trip Summary"
3. See winning hotel and top restaurants
4. Check cost per person
5. Share with your group!

---

## 🔑 Optional: Enable Advanced Features

### Firebase Authentication
1. Create project at https://console.firebase.google.com
2. Enable Authentication → Google Sign-In
3. Copy config to `.env`:
```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
```

### Email Invitations
1. Create account at https://www.emailjs.com
2. Create email service and template
3. Add to `.env`:
```env
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=user_xxx
```

### Yelp API (Enhanced Data)
1. Get API key from https://www.yelp.com/developers
2. Add to `.env`:
```env
YELP_API_KEY=your_key_here
```

---

## 🎯 Testing the Full Flow

### Scenario: Planning a Mammoth Ski Trip

**Group Members:**
- You (Sarah) - Budget: $500, Dates: 3/10-3/15
- Friend (Mike) - Budget: $400, Dates: 3/12-3/17
- Friend (Lisa) - Budget: $600, Dates: 3/11-3/16

**Expected Results:**
- Date Overlap: 3/12 to 3/15 (3 days all are free)
- Total Budget: $1,500
- Cost Per Person: $500
- Location: Mammoth, CA (or most votes)

**Flow:**
1. Sarah creates lobby and joins
2. Sarah sets destination to "Mammoth, CA"
3. Mike and Lisa join via invite link
4. Each person sets their preferences
5. App shows 3/12-3/15 as overlap dates
6. App displays hotels and restaurants in Mammoth
7. Everyone votes on their favorites
8. Top-voted hotel and restaurants shown in summary
9. Final cost breakdown displays $500/person

---

## 🐛 Troubleshooting

### "No hotels found"
- **Fix**: Make sure the proxy server is running on port 5000
- **Check**: `node server/server.js` in separate terminal

### "Auth not configured"
- **Fix**: This is expected if you haven't set up Firebase
- **Workaround**: Click "Continue Without Auth" - most features work without signing in

### "Failed to send invitation"
- **Fix**: EmailJS not configured - use the copy-link feature instead
- **Workaround**: Copy shareable link and send manually

### Server not starting
- **Fix**: Make sure port 5000 is not in use
- **Alternative**: Change port in `server/server.js` (line with `process.env.PORT`)

### Module not found errors
- **Fix**: Delete `node_modules` and `package-lock.json`
- **Reinstall**: `npm install`

---

## 📱 Mobile Testing

Open in browser DevTools:
1. Press F12
2. Click device toolbar icon (Ctrl+Shift+M)
3. Select iPhone or Android device
4. Test all features on mobile view

Should work perfectly with:
- Responsive grids
- Touch-friendly buttons
- Readable text sizes
- Proper navigation

---

## 🎨 Customization

### Change Color Scheme
Edit `src/styles.css`:
```css
:root{
  --accent: #06b6d4;  /* Change this to your color */
}
```

### Change Gradient Background
Edit `src/styles.css`:
```css
body{
  background: linear-gradient(135deg, #YOUR_COLOR1, #YOUR_COLOR2, #YOUR_COLOR3);
}
```

### Modify Brand Name
Edit `src/components/Navbar.jsx`:
```jsx
<h1 className="brand">✈️ Your App Name</h1>
```

---

## 🚢 Next Steps (Milestone 4)

- [ ] Deploy frontend to Vercel/Netlify
- [ ] Deploy backend to Render/Railway
- [ ] Update environment variables for production
- [ ] Test live deployment
- [ ] Add deployment URL to README

---

**Questions?** Check the main README.md for detailed documentation.
