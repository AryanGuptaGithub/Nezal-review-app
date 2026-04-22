# ⭐ Review Collection System

A production-ready, Awwwards-style review collection web application built with **Next.js 14**, **MongoDB (Mongoose)**, and **Tailwind CSS**.

---

## ✨ Features

- **User Review Page** (`/`) — Premium dark UI with animated form
- **Thank You Page** (`/thank-you`) — Animated success screen
- **Admin Dashboard** (`/admin`) — Password-protected, searchable, filterable
- Interactive star rating (hover + click)
- Multi-select profession checkboxes
- Toast notifications & loading spinner
- Fully responsive (mobile-first)
- Empty state & error handling
- MongoDB with connection caching (no duplicate connections)

---

## 🗂️ Project Structure

```
review-collection-system/
├── app/
│   ├── layout.js              # Root layout (fonts, metadata)
│   ├── globals.css            # Global styles + Tailwind
│   ├── page.js                # / — Review submission form
│   ├── thank-you/
│   │   └── page.js            # /thank-you — Success page
│   ├── admin/
│   │   └── page.js            # /admin — Admin dashboard
│   └── api/
│       └── reviews/
│           └── route.js       # POST + GET /api/reviews
├── lib/
│   └── mongodb.js             # MongoDB connection with caching
├── models/
│   └── Review.js              # Mongoose schema
├── .env.local.example         # Environment variable template
├── tailwind.config.js
├── next.config.js
├── package.json
└── README.md
```

---

## ⚙️ Local Development Setup

### 1. Prerequisites

- **Node.js** v18+ ([Download](https://nodejs.org))
- **npm** v9+
- A **MongoDB Atlas** account (free tier works perfectly)

### 2. Clone / Create the project

```bash
# If cloning from GitHub:
git clone https://github.com/YOUR_USERNAME/review-collection-system.git
cd review-collection-system

# Install dependencies
npm install
```

### 3. Set up MongoDB Atlas

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account → **Create a Free Cluster**
3. In **Database Access** → Add a new user with **Read/Write** permissions
4. In **Network Access** → Add IP `0.0.0.0/0` (allows all IPs, needed for Vercel)
5. In your cluster → click **Connect** → **Connect your application**
6. Copy the connection string (looks like):
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 4. Configure environment variables

```bash
# Copy the example file
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/reviews?retryWrites=true&w=majority
ADMIN_PASSWORD=your_secure_admin_password
NEXT_PUBLIC_ADMIN_PASSWORD=your_secure_admin_password
```

> ⚠️ **IMPORTANT**: `ADMIN_PASSWORD` and `NEXT_PUBLIC_ADMIN_PASSWORD` must be the **same value**.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📍 Routes

| Route | Description |
|-------|-------------|
| `/` | Review submission form |
| `/thank-you` | Success page after submission |
| `/admin` | Admin dashboard (password protected) |
| `POST /api/reviews` | Create a new review |
| `GET /api/reviews?key=PASSWORD` | Fetch all reviews (admin only) |

---

## 🔐 Admin Access

Navigate to `/admin` and enter the password you set in `ADMIN_PASSWORD`.

**Default password**: `admin123` (change this before deploying!)

---

## 🚀 Deployment on Vercel

### Step 1: Push to GitHub

```bash
# Initialize git (if not already)
git init
git add .
git commit -m "Initial commit: Review Collection System"

# Create a new repo on GitHub (github.com/new), then:
git remote add origin https://github.com/YOUR_USERNAME/review-collection-system.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in (use GitHub)
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **"Deploy"**

### Step 3: Add Environment Variables on Vercel

After the initial deploy (which will fail without env vars):

1. Go to your project on Vercel
2. Click **Settings** → **Environment Variables**
3. Add these three variables:

| Name | Value |
|------|-------|
| `MONGODB_URI` | `mongodb+srv://...` |
| `ADMIN_PASSWORD` | `your_secure_password` |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | `your_secure_password` (same as above) |

4. Make sure all are checked for **Production**, **Preview**, and **Development**
5. Go to **Deployments** → click the three dots on latest → **Redeploy**

Your app will be live at `https://your-project-name.vercel.app` 🎉

---

## 🗄️ Database Schema

```javascript
{
  name: String,        // required
  email: String,       // optional
  phone: String,       // optional
  profession: [String], // array of: Homemaker | Student | Self-Employed | Services | Business
  product: String,     // required
  review: String,      // required
  rating: Number,      // 1–5, required
  createdAt: Date,     // auto (timestamps: true)
  updatedAt: Date,     // auto (timestamps: true)
}
```

---

## 🔌 API Reference

### `POST /api/reviews`
Create a new review.

**Request body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 98765 43210",
  "profession": ["Student", "Services"],
  "product": "Premium Moisturizer",
  "review": "Absolutely loved this product!",
  "rating": 5
}
```

**Response (201):**
```json
{
  "success": true,
  "data": { "_id": "...", "name": "John Doe", ... }
}
```

---

### `GET /api/reviews?key=PASSWORD&search=query&rating=5`
Fetch all reviews (admin only).

**Query params:**
- `key` (required) — admin password
- `search` (optional) — search term (name, product, review)
- `rating` (optional) — filter by exact star rating (1-5 or "all")

**Response (200):**
```json
{
  "success": true,
  "count": 42,
  "data": [...]
}
```

---

## 🎨 Tech Stack

| Technology | Purpose |
|-----------|---------|
| Next.js 14 (App Router) | Framework + API routes |
| MongoDB Atlas | Database |
| Mongoose | ODM / Schema validation |
| Tailwind CSS | Styling |
| react-hot-toast | Toast notifications |
| Cormorant Garamond | Display font |
| DM Sans | Body font |
| Vercel | Hosting |

---

## 🎁 Bonus Features Included

- ✅ Toast notifications on submit (success + error)
- ✅ Loading spinner on form submit
- ✅ Empty state in admin panel
- ✅ Search + rating filter in admin
- ✅ Review count stats (total, avg rating, 5-star count, this month)
- ✅ Rating distribution display
- ✅ Avatar initials in review cards
- ✅ Sticky admin header with logout
- ✅ Animated thank you page with floating particles

---

## 🛠️ Troubleshooting

**"Please define the MONGODB_URI environment variable"**
→ You forgot to create `.env.local`. Copy from `.env.local.example`.

**MongoDB connection timeout**
→ Check Network Access in MongoDB Atlas — add `0.0.0.0/0` to whitelist.

**Admin page shows "Unauthorized"**
→ Ensure `ADMIN_PASSWORD` and `NEXT_PUBLIC_ADMIN_PASSWORD` match in Vercel env vars.

**Vercel build fails**
→ Check that all env vars are set in Vercel dashboard. Redeploy after adding them.
