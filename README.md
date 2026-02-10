# Senior Project: React Application with GitHub Copilot

📋 Project Information
Student Name: [Anthony Kim]
GitHub Username: [Anthony-Kim2026]
Repository URL: [https://github.com/SC-Software-Engineering2025-2026/final-project-Anthony-Kim2026.git]
Deployed URL: [To be added after deployment]

Project Overview Project Title Planning a trip made easier!

Project Description "Planning a trip made easier!" is a web app that helps groups of friends plan vacations without the stress of messy group chats. Usually, one person has to do all the work and ask everyone "What is your budget?" or "When are you free?" over and over again. This app changes that by letting everyone join a shared group and answer those questions privately.

Once everyone puts in their information, the app does the hard work automatically. It looks at everyone's answers to find the dates that work for everyone and calculates a total group budget. Then, it searches for hotels and restaurants that actually fit those limits. Finally, the group gets to vote "Yes" or "No" on the options, so the final trip is something everyone agrees on.

Motivation I chose this project because I am currently trying to plan a snowboarding trip to Mammoth with my friends, and it is very difficult to get everyone on the same page. Some people have less money to spend, and some have different days off. I wanted to build a tool that solves this real-life problem for me. I am also interested in learning how to make an app where multiple users can contribute data to the same page, and how to use outside data (like Yelp or Google) to make recommendations.

## 🛠️ Technical Specifications

Feature 1: The Group Lobby A "waiting room" page where I can send a link to my friends. As they join, their names appear on the screen so we know who is part of the trip.

Feature 2: Private Inputs A form where each friend enters their max budget and the dates they are free. They don't have to tell the group their budget; the app just uses the numbers for the math.

Feature 3: The 'Best Fit' Calculator A function in the code that looks at all the dates to find the overlap (when everyone is free) and adds up the budgets to see how much we can spend on a hotel.

Feature 4: Automatic Research (API) The app connects to the Yelp or Google Places API. It automatically searches for hotels and restaurants in the destination city (like Mammoth) that fit the group's budget and dates.

Feature 5: Voting System The results from the search show up as cards. Everyone in the group can click "Vote Yes" or "Vote No" on the hotels and food spots.

Feature 6: The "Trip Summary" Dashboard Once the voting is finished, this page automatically displays the "winning" hotel and restaurants based on the highest number of votes. It breaks down the final estimated cost per person and generates a clean, shareable itinerary that summarizes exactly where the group is going and how much it will cost.


### Technology Stack

| Category | Technology/Library |
|----------|-------------------|
| **Frontend Framework** | React 18.x |
| **UI Library** | [e.g., Material-UI, Chakra UI, Tailwind CSS] |
| **State Management** | [e.g., Context API, Redux, Zustand] |
| **APIs/Backend** | [e.g., REST API, Firebase, Supabase] |
| **Routing** | [e.g., React Router] |
| **HTTP Client** | [e.g., Axios, Fetch API] |
| **Additional Libraries** | [e.g., date-fns, chart.js, etc.] |

### User Interface Design
[Describe the main pages/views of your application and their purpose. Include wireframes or sketches if available.]

**Main Views:**
1. [View Name] - [Purpose]
2. [View Name] - [Purpose]
3. [View Name] - [Purpose]

### Data Management
[Explain how your application will handle data. What data needs to be stored? Will you use local storage, a database, or external APIs?]

---

## 🤖 GitHub Copilot Integration

### Planned Use Cases
- [ ] Component scaffolding and boilerplate code
- [ ] API integration and data fetching logic
- [ ] Writing unit tests
- [ ] [Other use case]

---

## 📅 Project Timeline & Milestones

### Milestone 1: Project Setup ✅
**Target Date:** [Date]

**Deliverables:**
- [x] Initialize React project
- [x] Set up GitHub repository
- [x] Configure GitHub Copilot
- [x] Create basic project structure

---

### Milestone 2: Core Features 🚧
**Target Date:** [Date]

**Deliverables:**
- [ ] [Specific feature to implement]
- [ ] [Specific feature to implement]
- [ ] [Specific feature to implement]
- [ ] [Specific feature to implement]

---

### Milestone 3: UI/UX Polish 📋
**Target Date:** [Date]

**Deliverables:**
- [ ] [UI improvement task]
- [ ] [Styling task]
- [ ] [Responsive design implementation]
- [ ] [Accessibility improvements]

---

### Milestone 4: Testing & Deployment 🚀
**Target Date:** [Date]

**Deliverables:**
- [ ] Write and run tests
- [ ] Fix bugs and optimize performance
- [ ] Deploy to hosting platform
- [ ] Prepare final presentation

---

## ✅ Success Criteria

- [ ] All core features are functional
- [ ] Application is deployed and accessible online
- [ ] Code is well-documented with clear comments
- [ ] [Additional criterion]
- [ ] [Additional criterion]

---

## 🚀 Getting Started

### Prerequisites
```bash
Node.js (v16 or higher)
npm
Git
```

### Quick Install (Vite)

1. Clone the repository
```bash
git clone [your-repo-url]
cd final-project-Anthony-Kim2026
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open http://localhost:5173 in your browser (Vite default)

Notes:
- This project uses Vite for development. The entry point is `src/index.jsx` and the app mounts into the `div#root` in `index.html`.
- If you prefer Yarn: replace `npm install` with `yarn` and `npm run dev` with `yarn dev`.

Using VS Code "Go Live" / Live Server
-- The Live Server (Go Live) extension serves static files and cannot run unbundled ES modules from `src`.
-- To use the VS Code Live Server (or any static server), build the app and then serve the generated `dist` folder.

1. Build the production bundle
```bash
npm run build
```

2a. Serve the `dist` folder with the included `serve` script
```bash
npm run serve
```

2b. Or point Live Server to the `dist` folder: in VS Code, open the `dist` folder and click "Go Live" (serves the static build on port 5500 by default).

3. Open the served URL (e.g., http://127.0.0.1:5000 or the one shown by `serve`/Live Server).

If you try to open `index.html` directly from the filesystem (file://), the app will fail because browser modules and imports require an HTTP server.

---

## Milestone 3: Advanced Features (Auth, Real APIs, Invitations)

This project includes scaffolding for Milestone 3. Sign-ins use Firebase; real hotel data is fetched via a proxy to the Yelp Fusion API; invitations are sent with EmailJS. You must create accounts and add API keys locally.

### Environment variables
Create a `.env` file in the project root with these entries (Vite uses `VITE_` prefix):

```
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id

# If using the local Express proxy
YELP_API_KEY=your_yelp_api_key

# For EmailJS
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=user_xxx

# Optional: override search API URL (useful for deployed proxy)
VITE_SEARCH_API=http://localhost:5000/api/searchHotels

```

### Firebase Auth setup
1. Create a Firebase project at https://console.firebase.google.com
2. Enable Authentication > Sign-in methods > Google
3. Copy the config values into `.env` as shown above.

### Yelp API proxy (local)
This repo contains a small Express proxy at `server/server.js` that forwards requests to Yelp using `YELP_API_KEY` from your environment.

Run locally:
```bash
export YELP_API_KEY="your_key"
node server/server.js
# or with nodemon for auto-reload
npx nodemon server/server.js
```

Then set `VITE_SEARCH_API` to `http://localhost:5000/api/searchHotels` (or the port you choose).

### EmailJS
1. Create an account at https://www.emailjs.com
2. Create a service and email template (include `to_email`, `inviter_name`, `lobby_link` placeholders)
3. Add `VITE_EMAILJS_*` variables to `.env`

### Running the full flow locally
1. Install deps: `npm install`
2. Start the local Yelp proxy (if you have a Yelp API key): `node server/server.js` (or `npx nodemon server/server.js`)
3. Start the dev server: `npm run dev`
4. Visit http://localhost:5173, Login, create a lobby, set preferences, and check Results.

If you want, I can help set up the Firebase config and test the flow once you provide keys or authorize access.

---

## 📁 Project Structure

```
project-root/
├── public/
│   ├── index.html
│   └── assets/
├── src/
│   ├── components/
│   │   ├── [Component1]/
│   │   ├── [Component2]/
│   │   └── ...
│   ├── pages/
│   │   ├── [Page1].jsx
│   │   └── [Page2].jsx
│   ├── hooks/
│   ├── context/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

---

## 🧪 Testing

[Describe your testing approach]

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

---

## 🌐 Deployment

[Describe your deployment process and platform]

**Deployment Platform:** [Vercel/Netlify/GitHub Pages/etc.]

**Live URL:** [To be added]

---

## 📸 Screenshots

[Add screenshots of your application once developed]

### Home Page
![Home Page](./screenshots/home.png)

### [Feature Name]
![Feature](./screenshots/feature.png)

---

## 🎓 Reflections & Learnings

### What I Learned
[Reflect on what you learned throughout this project]

### Challenges Faced
[Discuss significant challenges and how you overcame them]

### GitHub Copilot Experience
[Discuss how GitHub Copilot helped or hindered your development process. Provide specific examples.]

### Future Improvements
[What would you do differently or add if you had more time?]

---

## 📚 Resources & References

- [React Documentation](https://react.dev)
- [GitHub Copilot Documentation](https://docs.github.com/copilot)
- [Other resource]
- [Other resource]

---

# 📊 Grading Rubric

## Total Points: 100

### 1. Project Planning & Documentation (20 points)

| Criteria | Excellent (5) | Good (4) | Fair (3) | Poor (1-2) |
|----------|--------------|----------|----------|-----------|
| **Project Proposal** | Complete, clear, well-thought-out proposal | Mostly complete with minor gaps | Basic proposal with significant gaps | Incomplete or unclear |
| **README.md** | Professional, comprehensive, includes all sections | Good documentation with minor omissions | Basic documentation | Minimal or missing |
| **Code Comments** | Clear, helpful comments throughout | Good comments on complex sections | Some comments present | Few or no comments |
| **Milestone Tracking** | All milestones met on time | Most milestones met with minor delays | Several milestones delayed | Poor milestone adherence |

---

### 2. Technical Implementation (35 points)

| Criteria | Excellent (9-10) | Good (7-8) | Fair (5-6) | Poor (1-4) |
|----------|-----------------|-----------|-----------|-----------|
| **React Components** | Well-structured, reusable, follows best practices | Good structure with minor issues | Basic components with some poor practices | Poorly structured |
| **State Management** | Effective state management throughout | Good state management with minor inefficiencies | Basic state management | Poor state handling |
| **API Integration / Data Handling** | Robust error handling, efficient data flow | Good implementation with minor gaps | Basic implementation | Incomplete or buggy |
| **Code Quality & Organization** | Clean, organized, follows conventions | Mostly clean and organized | Some organization issues | Messy or disorganized |

---

### 3. Feature Completion & Functionality (25 points)

| Criteria | Excellent (9-10) | Good (7-8) | Fair (5-6) | Poor (1-4) |
|----------|-----------------|-----------|-----------|-----------|
| **Core Features** | All features fully implemented and working | Most features working with minor bugs | Some features incomplete or buggy | Many missing or broken features |
| **User Experience** | Intuitive, smooth, professional | Good UX with minor usability issues | Functional but not polished | Poor or confusing UX |
| **Testing & Bug Fixes** | Thorough testing, minimal bugs | Good testing, few minor bugs | Some testing, several bugs | Little testing, many bugs |

---

### 4. GitHub Copilot Usage & Learning (10 points)

| Criteria | Excellent (5) | Good (4) | Fair (3) | Poor (1-2) |
|----------|--------------|----------|----------|-----------|
| **Effective Use of Copilot** | Strategic use, understands suggestions, improves productivity | Good use with some reliance | Basic use, limited understanding | Minimal or blind acceptance |
| **Code Understanding** | Can explain all code, modifies suggestions appropriately | Understands most code | Limited understanding | Cannot explain code |

---

### 5. Presentation & Deployment (10 points)

| Criteria | Excellent (5) | Good (4) | Fair (3) | Poor (1-2) |
|----------|--------------|----------|----------|-----------|
| **Final Presentation** | Clear, engaging, demonstrates deep understanding | Good presentation with minor issues | Basic presentation | Unclear or unprepared |
| **Deployment** | Successfully deployed, fully functional online | Deployed with minor issues | Deployed but with significant issues | Not deployed or non-functional |

---

# 🎯 Detailed Milestone Guide

## Milestone 1: Project Initiation & Planning (Week 1-2)

### Deliverables
- ✅ Completed project proposal document
- ✅ GitHub repository created with initial README
- ✅ React project initialized with basic folder structure
- ✅ GitHub Copilot configured and tested
- ✅ Wireframes or mockups of main views

### Success Criteria
- Clear project scope and feature list defined
- Development environment fully set up
- Can successfully create and commit code to GitHub

---

## Milestone 2: Core Functionality Development (Week 3-5)

### Deliverables
- 🔲 Basic component structure implemented
- 🔲 At least 2-3 core features working
- 🔲 State management implemented
- 🔲 API integration or data handling in place
- 🔲 Regular commits showing progress

### Success Criteria
- Application demonstrates core concept/purpose
- Components are reusable and well-organized
- Data flows correctly through the application

---

## Milestone 3: Feature Completion & UI Polish (Week 6-8)

### Deliverables
- 🔲 All planned features implemented
- 🔲 UI styled with chosen library or CSS framework
- 🔲 Responsive design working on mobile and desktop
- 🔲 Error handling and loading states implemented
- 🔲 Code comments and documentation added

### Success Criteria
- Application looks professional and polished
- User experience is intuitive and smooth
- No major bugs in core functionality

---

## Milestone 4: Testing, Optimization & Deployment (Week 9-10)

### Deliverables
- 🔲 Comprehensive testing completed
- 🔲 All known bugs fixed
- 🔲 Performance optimized
- 🔲 Application deployed to hosting platform (Vercel, Netlify, etc.)
- 🔲 README updated with deployment URL and instructions

### Success Criteria
- Application is live and accessible via URL
- All features work correctly in production
- Documentation is complete and accurate

---

## Milestone 5: Final Presentation (Week 11)

### Deliverables
- 🔲 Presentation slides or demo prepared
- 🔲 Live demonstration of application
- 🔲 Code walkthrough highlighting key components
- 🔲 Discussion of GitHub Copilot usage and lessons learned
- 🔲 Reflection on challenges and solutions

### Presentation Requirements (10-15 minutes)
1. Project overview and motivation
2. Live demo of key features
3. Technical highlights and interesting code
4. How GitHub Copilot helped (with specific examples)
5. Challenges faced and how you overcame them
6. What you learned and future improvements

---

# 💡 Tips for Success

## GitHub Best Practices
- ✅ Commit regularly with clear, descriptive messages
- ✅ Use branches for new features
- ✅ Write a comprehensive README with setup instructions
- ✅ Include a .gitignore file to exclude node_modules and sensitive data
- ✅ Use meaningful branch names (feature/user-auth, bugfix/login-error)

## Working with GitHub Copilot
- ✅ Always review and understand suggested code before accepting
- ✅ Use comments to guide Copilot toward desired solutions
- ✅ Test all code thoroughly, especially AI-generated suggestions
- ✅ Modify suggestions to match your project's style and needs
- ✅ Document interesting or non-obvious code sections
- ⚠️ Don't blindly accept suggestions - understand what the code does
- ⚠️ Be aware of potential security issues in generated code

## Time Management
- ⏰ Start early and work consistently
- ⏰ Build incrementally - get one feature working before moving to the next
- ⏰ Test frequently to catch issues early
- ⏰ Leave time for polish and deployment
- ⏰ Ask for help when stuck - don't wait until the last minute

## Code Quality
- 📝 Write clean, readable code
- 📝 Follow consistent naming conventions
- 📝 Keep components small and focused
- 📝 Extract reusable logic into custom hooks
- 📝 Handle errors gracefully
- 📝 Add loading states for async operations

---

# 🔗 Helpful Resources

## React
- [React Official Documentation](https://react.dev)
- [React Hooks Documentation](https://react.dev/reference/react)
- [React Router Documentation](https://reactrouter.com)

## GitHub Copilot
- [GitHub Copilot Documentation](https://docs.github.com/copilot)
- [Getting Started with Copilot](https://docs.github.com/copilot/getting-started-with-github-copilot)

## Deployment Platforms
- [Vercel](https://vercel.com)
- [Netlify](https://netlify.com)
- [GitHub Pages](https://pages.github.com)
- [Render](https://render.com)

## UI Libraries & Styling
- [Tailwind CSS](https://tailwindcss.com)
- [Material-UI](https://mui.com)
- [Chakra UI](https://chakra-ui.com)
- [React Bootstrap](https://react-bootstrap.github.io)

## Additional Tools
- [Axios](https://axios-http.com) - HTTP client
- [React Query](https://tanstack.com/query) - Data fetching
- [Zustand](https://zustand-demo.pmnd.rs) - State management
- [React Hook Form](https://react-hook-form.com) - Form handling

---

## 📞 Getting Help

If you encounter issues:
1. Check the documentation for the library/tool you're using
2. Search Stack Overflow for similar problems
3. Ask GitHub Copilot for suggestions (but verify the code!)
4. Discuss with classmates (collaboration is encouraged!)

---

**Good luck with your project! 🚀**
