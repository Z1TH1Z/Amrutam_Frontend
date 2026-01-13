# AMRUTAM Website Replica

A pixel-perfect replica of the AMRUTAM Ayurvedic doctors registration and FAQ website, built with React + Vite.

## 📋 Project Overview

This project recreates the visual design and functionality of the AMRUTAM website. It includes a multi-page layout with a fully responsive design, matching color schemes, typography, and interactive elements.

## 🚀 Tech Stack

- **Framework:** React.js (v18)
- **Build Tool:** Vite
- **Routing:** React Router DOM (v6)
- **Styling:** CSS Modules / Vanilla CSS with CSS Variables
- **Language:** JavaScript (ES6+)

## 🛠️ Installation & Setup

1.  **Navigate to the project directory:**
    ```bash
    cd C:\Users\Divyam Sahu\.gemini\antigravity\scratch\ayurvedic-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) in your browser.

4.  **Build for production:**
    ```bash
    npm run build
    ```

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx       # Main navigation
│   ├── Hero.jsx         # Landing page hero section
│   ├── FAQ.jsx          # FAQ accordion component
│   ├── ...              # (Featured, WhyDoctors, JoinCircle, etc.)
├── pages/               # Page components
│   ├── HomePage.jsx     # Main landing page route (/)
│   ├── FAQPage.jsx      # Dedicated FAQ route (/faq)
├── App.jsx              # Main app wrapper & routing config
├── index.css            # Global styles & design tokens
└── main.jsx             # Entry point
```

## 🎨 Design System

The project uses CSS variables (Tokens) defined in `src/index.css` for consistency:

- **Colors:**
    - Primary Green: `#2D5A3D` (Buttons, Headings)
    - Cream/Beige: `#FFF7E2` to `#FAF6F0` (Backgrounds)
    - Yellow: `#E8C547` (Accents, Gradients)
    - Text: Dark `#333333`, Muted `#666666`

- **Typography:**
    - Headings: `serif` (e.g., 'Playfair Display' or similar fallback)
    - Body: `sans-serif` (system default or configured)

## 🖼️ Image Customization

All images are currently implemented as CSS/HTML placeholders. To add your own images, look for the `{/* Add your image here */}` comments in the components or the generic `image-placeholder` classes.

**Key Locations for Images:**
1.  `Navbar.jsx` - Logo
2.  `Hero.jsx` - Main Hero Image
3.  `Featured.jsx` - Medical/Press Logos
4.  `WhyDoctors.jsx` - Feature Illustration Images
5.  `AppShowcase.jsx` - Mobile App Screens
6.  `Testimonials.jsx` - Doctor Avatars
7.  `DownloadApp.jsx` - App Store Badges (Optional svg replacement)

## 📄 Pages

### 1. Home Page (`/`)
Contains all primary informational sections:
- **Hero:** "Join Amrutam" CTA
- **Featured:** Press logos
- **Why Doctors Choose Us:** 5 key benefits
- **Join Process:** Step-by-step onboarding
- **App Showcase:** Tabs for Consultations, Payments, Schedule
- **Testimonials:** Reviews from practitioners
- **FAQ Preview:** Accordion list
- **Contact:** "Let's Connect" form

### 2. FAQ Page (`/faq`)
A dedicated resource page featuring:
- **Search Bar:** For finding answers fast
- **Category Tabs:** Consultation, Wallet, Forum, Shop
- **Comprehensive Q&A:** Detailed accordion lists
- **Download Section:** Promotes the mobile app

## 🤝 Contribution

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---
**Note:** This is a frontend-only replica. Forms (Login, Contact) prevent default submission but do not connect to a backend API.
