# 🌍 AI Travel Planner

**Your personal AI-powered travel assistant.** Generate personalized travel itineraries, hotel recommendations, and daily plans in seconds using Google Gemini AI.


## 🚀 Features

- **🤖 AI-Powered Itineraries:** Generates day-by-day travel plans, hotel suggestions, and budget estimates using **Google Gemini**.
- **🔐 Secure Authentication:** User management and secure login handling via **Clerk**.
- **💾 Save & Manage Trips:** Persist your favorite trips to **MongoDB** and access them anytime.
- **📸 Dynamic Visuals:** Automatically fetches high-quality destination images using the **Unsplash API**.
- **🔗 Shareable Links:** Generate public, read-only links to share your itineraries with friends (e.g., `/view-trip/65f2...`).
- **📱 Responsive Design:** Fully optimized for desktop and mobile devices.

---

## 🛠️ Tech Stack

**Frontend:**
- ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) **React.js (Vite)**
- ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white) **Tailwind CSS**
- **Axios** (API Requests)

**Backend:**
- ![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white) **Node.js**
- ![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge) **Express.js**

**Database & Services:**
- ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white) **MongoDB Atlas**
- ![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF?style=for-the-badge&logo=clerk&logoColor=white) **Clerk Authentication**
- ![Google Gemini](https://img.shields.io/badge/Google%20Gemini-AI-8E75B2?style=for-the-badge&logo=google&logoColor=white) **Google Gemini AI**
- **Unsplash API** (Image fetching)

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository
```bash
git clone [https://github.com/YOUR_USERNAME/travel-ai-app.git](https://github.com/YOUR_USERNAME/travel-ai-app.git)
cd travel-ai-app
```
### 2. Setup Backend (Server)
```bash
cd server
npm install
```
**Create a .env file in the server folder and add your secrets:**
```bash
PORT=5000
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_google_gemini_api_key
CLERK_SECRET_KEY=your_clerk_secret_key
```
### 3. Setup Frontend (Client)
```bash
cd ../client
npm install
```
**Create a .env.local file in the client folder and add your public keys:**
```bash
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```
---

## Running the App

### 1. Start Backend
```bash
cd server
npm run dev
# Server running on http://localhost:5000
```
### 2. Start Frontend
```bash
cd client
npm run dev
# Client running on http://localhost:5173
```
