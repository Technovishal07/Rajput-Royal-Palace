# 🏨 Rajput Royal Palace – Premium Hotel Booking & Management System

Welcome to **Rajput Royal Palace**, a luxurious and modern hotel booking platform designed to provide guests with a seamless online reservation experience. The system enables customers to explore rooms, check availability, make reservations, discover exclusive offers, and enjoy a premium hospitality experience.

---

## 🌟 Project Overview

Rajput Royal Palace is a full-stack hotel booking application built using modern web technologies. The platform allows visitors to browse room categories, view detailed room information, submit booking requests, and explore hotel facilities through a beautiful and responsive interface.

The website is designed with a premium luxury theme inspired by royal heritage hotels and palaces.

---

## 🛠️ Tech Stack

### Frontend
- ⚛️ React.js
- 🎨 Tailwind CSS
- 📦 Swiper.js
- 🌙 Dark Mode Support
- 🔥 React Icons

### Backend
- 🚀 Node.js
- ⚙️ Express.js
- 💾 MongoDB Compass

### Deployment
- 🌐 Frontend: Vercel / Netlify
- ⚙️ Backend: Render / Railway / AWS
- 🗄️ Database: MongoDB Compass

---

## ✨ Features

### 🏨 Hotel Room Booking
- Online room reservation system
- Check-in & Check-out selection
- Guest management
- Room type selection
- Booking form validation

### 🔍 Smart Search & Filters
- Filter rooms by category
- Search available accommodations
- User-friendly booking experience

### 🌙 Dark Mode
- Premium dark theme
- Light/Dark mode toggle
- Smooth theme switching

### 🎁 Special Offers
- Seasonal discounts
- Festival offers
- Promotional packages
- Exclusive deals

### ⭐ Customer Reviews & Ratings
- User feedback system
- Ratings and testimonials
- Trust-building reviews

### 🏊 Hotel Facilities
- Luxury Rooms
- Free Wi-Fi
- Restaurant
- Swimming Pool
- Spa & Wellness
- Parking Area
- Room Service
- Conference Hall

### 📍 Google Maps Integration
- Live location view
- Easy navigation
- Nearby attractions

### 📱 Fully Responsive Design
- Desktop
- Laptop
- Tablet
- Mobile Devices

---

## 📂 Project Structure

```bash
Rajput-Royal-Palace/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── Components/
│   │   ├── Pages/
│   │   ├── Assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── Models/
│   ├── Routes/
│   ├── Config/
│   ├── .env
│   ├── index.js
│   └── package.json
│
├── README.md
└── .env
```

---

## 📥 Installation Guide

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Technovishal07/Rajput-Royal-Palace.git

cd rajput-royal-palace
```

### 2️⃣ Install Frontend Dependencies

```bash
cd frontend

npm install
```

### 3️⃣ Install Backend Dependencies

```bash
cd ../backend

npm install
```

### 4️⃣ Setup Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

```

### 5️⃣ Start Backend Server

```bash
cd backend

npm run dev
```

or

```bash
npm start
```

Backend runs at:

```bash
http://localhost:5000
```

### 6️⃣ Start Frontend Server

```bash
cd frontend

npm run dev
```

Frontend runs at:

```bash
http://localhost:5173
```

---

## 🗄️ Database

MongoDB Atlas is recommended for production deployment.

### Example Connection

```javascript
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));
```

---

## 🌐 Deployment

### Frontend

- Vercel
- Netlify

Build Command:

```bash
npm run build
```

Output Folder:

```bash
dist
```

### Backend

- Render
- Railway
- AWS EC2

Start Command:

```bash
npm start
```

### Database
```bash
MongoDB Compass
```

## 🔮 Future Enhancements

- 💳 Online Payment Gateway
- 📧 Email Notifications
- 🔐 User Authentication
- 📅 Room Availability Calendar
- 🧾 Invoice Generation

---

## 👨‍💻 Developer

**Vishal Kumar**

### Rajput Royal Palace

*"Experience Royal Luxury, Comfort & Heritage."* 🏰✨

---
⭐ Don't forget to star this repository if you like the project.