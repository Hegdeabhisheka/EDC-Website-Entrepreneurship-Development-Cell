# 🚀 EDC Website — Entrepreneurship Development Cell

A full-stack MERN application for the Entrepreneurship Development Cell with a modern, glassmorphism UI.

---

## 📁 Project Structure

```
edc-website/
├── backend/                    # Node.js + Express API
│   ├── models/
│   │   ├── User.js             # Admin & user authentication
│   │   ├── Event.js            # Events model
│   │   ├── Startup.js          # Startup submissions
│   │   ├── Contact.js          # Contact form messages
│   │   ├── MOU.js              # MoU partnerships
│   │   └── Team.js             # Team members
│   ├── routes/
│   │   ├── auth.js             # /api/auth
│   │   ├── events.js           # /api/events
│   │   ├── startups.js         # /api/startups
│   │   ├── contact.js          # /api/contact
│   │   ├── mou.js              # /api/mou
│   │   ├── team.js             # /api/team
│   │   └── stats.js            # /api/stats
│   ├── middleware/
│   │   └── auth.js             # JWT auth middleware
│   ├── .env                    # Environment config
│   └── server.js               # Express server
│
└── frontend/                   # React + Vite
    └── src/
        ├── components/
        │   ├── Navbar/         # Navigation bar
        │   └── Footer/         # Footer
        ├── context/
        │   └── AuthContext.jsx # Auth state management
        ├── pages/
        │   ├── Home.jsx        # Landing page
        │   ├── About.jsx       # About EDC + timeline
        │   ├── Events.jsx      # Events listing with filters
        │   ├── StartupSubmission.jsx  # Multi-step startup form
        │   ├── Contact.jsx     # Contact form
        │   ├── SkillDevelopment.jsx
        │   ├── CSRActivities.jsx
        │   ├── WomenEmpowerment.jsx
        │   ├── MoUPartnerships.jsx
        │   ├── IndustrialCollaboration.jsx
        │   ├── OutreachPrograms.jsx
        │   └── admin/
        │       ├── AdminLogin.jsx
        │       ├── AdminDashboard.jsx
        │       ├── AdminEvents.jsx
        │       ├── AdminStartups.jsx
        │       └── AdminContacts.jsx
        ├── styles/
        │   └── global.css      # Global CSS design system
        └── utils/
            └── api.js          # Axios API calls
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm or yarn

---

### Step 1 — Install Backend

```bash
cd edc-website/backend
npm install
```

### Step 2 — Configure Environment

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/edc_website
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
ADMIN_EMAIL=admin@edc.com
ADMIN_PASSWORD=Admin@123
```

### Step 3 — Install Frontend

```bash
cd ../frontend
npm install
```

---

## 🏃 Running the App

### Backend (Terminal 1)
```bash
cd edc-website/backend
npm run dev
# Server starts at http://localhost:5000
```

### Frontend (Terminal 2)
```bash
cd edc-website/frontend
npm run dev
# App starts at http://localhost:5173
```

---

## 👤 First Admin Setup

After starting the backend, run this once to create the admin account:

```bash
curl -X POST http://localhost:5000/api/auth/seed-admin
```

Then login at: `http://localhost:5173/admin/login`
- Email: `admin@edc.com`
- Password: `Admin@123`

---

## 🌐 Pages

| URL | Page |
|-----|------|
| `/` | Home — Hero, Features, Stats |
| `/about` | About EDC, Mission, Timeline |
| `/skill-development` | Skill Programs |
| `/csr-activities` | CSR Initiatives |
| `/women-empowerment` | Women Programs |
| `/mou-partnerships` | MoU Partners |
| `/industrial-collaboration` | Industry Links |
| `/outreach-programs` | Outreach |
| `/events` | Events with Filters |
| `/startup-submission` | 4-Step Startup Form |
| `/contact` | Contact Form |
| `/admin` | Dashboard (protected) |
| `/admin/events` | Events Management |
| `/admin/startups` | Startup Review |
| `/admin/contacts` | Messages |

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | Public | Admin login |
| POST | `/api/auth/seed-admin` | Public | Create first admin |
| GET | `/api/events` | Public | List events |
| POST | `/api/events` | Admin | Create event |
| PUT | `/api/events/:id` | Admin | Update event |
| DELETE | `/api/events/:id` | Admin | Delete event |
| GET | `/api/startups` | Admin | List startups |
| POST | `/api/startups` | Public | Submit startup |
| PUT | `/api/startups/:id/status` | Admin | Update status |
| POST | `/api/contact` | Public | Submit message |
| GET | `/api/contact` | Admin | List messages |
| GET | `/api/mou` | Public | List MoUs |
| GET | `/api/stats/public` | Public | Homepage stats |
| GET | `/api/stats` | Admin | Dashboard stats |

---

## 🎨 Design System

- **Fonts**: Syne (display) + DM Sans (body)
- **Theme**: Dark glassmorphism with purple-pink gradients
- **Colors**: `--color-primary: #6c63ff`, `--color-secondary: #ff6584`
- **Animations**: Framer Motion for page transitions and reveals
- **Cards**: Glassmorphism with backdrop-filter blur

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Framer Motion |
| Styling | Pure CSS (no framework) |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| HTTP | Axios |
| Notifications | react-hot-toast |
