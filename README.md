# 📚 Online Library Management System

This project is a high-performance Online Library application built using **Vite + React**, developed as part of the Internshala React Assignment. 

It features dynamic routing, real-time search, and global state management, all wrapped in a modern, responsive user interface.

---

## 🛠️ Technical Stack

* **Frontend Library:** React 18 (Vite)
* **State Management:** Redux Toolkit
* **Routing:** React Router DOM v6
* **Styling:** Bootstrap 5 (CDN) & Custom CSS Modules
* **Persistence:** LocalStorage API

---

## 🌟 Key Features

### **1. Home Page**
* Dynamic "Time-of-day" welcome messaging.
* Categorized browsing chips generated from current inventory.
* "Popular Picks" showcase section.

### **2. Advanced Book Discovery**
* **Dynamic Filtering:** Filter books by genre/category via URL parameters (`/books/:category`).
* **Live Search:** Filter books by title or author instantly without page reloads.

### **3. Book Inventory Management**
* **Add Book Form:** A fully validated form with Redux integration.
* **State Integrity:** Implements `unshift` logic to ensure newly added books appear at the top of the collection.

### **4. Interactive Book Details**
* Comprehensive view of book metadata including ratings, descriptions, and cover art.
* Dynamic navigation with "Back to Browse" functionality.

### **5. Robust Error Handling**
* Custom **404 Page** that captures and displays the invalid URL entered by the user.
* Header-less layout for 404 views to focus user attention on recovery navigation.

---

## 🚀 Getting Started

### **Prerequisites**
* Node.js (v16.0.0 or higher)
* npm or yarn

### **1. Installation**
```bash
npm install