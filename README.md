# 📚 BookShelf - Book Management System

A modern, minimalist, and fully responsive web application built with **React (Vite)** and **Tailwind CSS**. This project allows users to perform full CRUD operations to manage a collection of books, featuring dynamic search, live filtering, and form validations.

---

## 🚀 Features

- ✅ **Full CRUD Operations**  
  Seamlessly **Add, View, Update, and Delete** book entries.

- 🔍 **Dynamic Search**  
  Instantly filter books by **title** or **author name** in real-time.

- 🎯 **Dynamic Genre Filter**  
  Automatically extracts unique genres from the active API data and updates the dropdown selection dynamically.

- 🛡️ **Smart Form Validation**  
  Dynamically restricts the publication year to prevent future years (Max limit set to current year).

- ⚠️ **Lightweight Confirmations**  
  Safe deletion mechanism using browser-native confirmation alerts.

- 📱 **100% Responsive Design**  
  Built using Tailwind's mobile-first approach, rendering beautifully across **Mobile**, **Tablet**, and **Desktop** screens.

---

## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| React.js (Vite) | Frontend Framework |
| Tailwind CSS | Styling |
| React Icons | Icons |
| Axios | API Integration |

---

## ⚙️ Local Installation & Setup

Follow these simple steps to get the project running locally on your machine.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/payal-meena/book-management-system.git
cd book-management-system
```

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Setup Environment Variables

Create a `.env` file in the root directory of the project and add your Mock API endpoint URL:

```env
VITE_API_URL=https://your-mock-api-provider.com
```

> Replace the URL above with your actual MockAPI.io, JSON Server, or hosted mock endpoint.

---

### 4️⃣ Run the Development Server

```bash
npm run dev
```

Open your browser and navigate to:

```bash
http://localhost:5173
```

---

## 📁 Project Structure

```bash
src/
├── api/
│   └── books.js          # Axios API instance and CRUD network requests
│
├── components/
│   ├── BookCard.jsx      # Individual book card component with interactive hovers
│   ├── BookForm.jsx      # Dynamic form to handle both Adding and Editing states
│   ├── GenreFilter.jsx   # Dynamic dropdown filter for book genres
│   ├── SearchBar.jsx     # Full-width text input filter for real-time search
│   ├── Navbar.jsx        # Navigation header and branding layout
│   ├── Loader.jsx        # Smooth animated spinner for loading states
│   └── ErrorMessage.jsx  # Elegant alert container for handling API failure states
│
└── Home.jsx              # Main Dashboard container coordinating all state & logic
```

---

## 🌐 Deployment

This application is fully responsive, including API integrations, and has been successfully deployed.

### 🔗 GitHub Repository
```bash
https://github.com/payal-meena/book-management-system
```

### 🚀 Live Deployed URL
```bash
https://book-management-system-hazel.vercel.app/
```
