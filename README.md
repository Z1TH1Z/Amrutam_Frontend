# AMRUTAM - Ayurvedic Doctors Platform

A modern, responsive web application for Ayurvedic doctors to register, connect with patients, and grow their practice. Built with React + Vite.

## 🌿 About

AMRUTAM is a comprehensive platform designed to help Ayurvedic practitioners expand their reach and manage their practice efficiently. The platform offers features like instant consultations, smart wallet management, community forums, and flexible scheduling.

## ✨ Features

- **Multi-page Application** with smooth routing
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Interactive Components** - FAQ accordions, tabbed interfaces, forms
- **Modern UI/UX** - Clean design with smooth animations
- **Optimized Performance** - Fast loading with Vite

## 🚀 Tech Stack

- **Framework:** React 19.2.0
- **Build Tool:** Vite 7.2.4
- **Routing:** React Router DOM 7.12.0
- **Styling:** Vanilla CSS with CSS Variables
- **Language:** JavaScript (ES6+)

## 📦 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Z1TH1Z/Amrutam_Frontend.git
    cd Amrutam_Frontend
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

5.  **Preview production build:**
    ```bash
    npm run preview
    ```

## 📂 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx       # Navigation with top banner
│   ├── Hero.jsx         # Landing hero section
│   ├── WhyDoctors.jsx   # Feature highlights
│   ├── JoinCircle.jsx   # Onboarding steps
│   ├── AppShowcase.jsx  # App screens showcase
│   ├── Testimonials.jsx # Doctor reviews
│   ├── FAQ.jsx          # FAQ accordion
│   ├── DownloadApp.jsx  # App download CTA
│   ├── LetsConnect.jsx  # Contact form
│   └── Footer.jsx       # Footer section
├── pages/               # Page components
│   ├── HomePage.jsx     # Main landing page (/)
│   └── FAQPage.jsx      # Dedicated FAQ page (/faq)
├── App.jsx              # Main app with routing
├── index.css            # Global styles & design tokens
└── main.jsx             # Entry point
```

## 🎨 Design System

### Colors
- **Primary Green:** `#2D5A3D` - Buttons, headings, accents
- **Cream/Beige:** `#FAF6F0` - Background
- **Yellow:** `#E8C547` - Highlights, gradients
- **Text:** `#2D2D2D` (dark), `#6B6B6B` (muted)

### Typography
- **Headings:** 'Outfit' font family
- **Body:** 'Inter' font family
- Fully responsive font sizing

### Components
- Smooth transitions and animations
- Consistent spacing using CSS variables
- Accessible and semantic HTML

## 📄 Pages

### Home Page (`/`)
- Hero section with CTA
- Featured press logos
- Why Doctors Choose Us (5 benefits)
- Join Process (4 steps)
- App Showcase (tabbed interface)
- Testimonials from practitioners
- FAQ preview
- Download app section
- Contact form

### FAQ Page (`/faq`)
- Search functionality
- Category tabs (Consultation, Wallet, Forum, Shop)
- Expandable FAQ items with smooth animations
- Load more functionality
- App download section
- Complete footer

## 🖼️ Adding Images

Images are configured to use local files with fallbacks. Place your images in `public/images/`:

- `hero-doctors.png` - Hero section team photo
- `app-screen-1.png`, `app-screen-2.png`, `app-screen-3.png` - App screenshots
- `download-app.png` - Download section visual

See `public/images/README.md` for detailed specifications.

## 🚀 Deployment

This project can be deployed on:
- **Vercel** (recommended for React apps)
- **Netlify**
- **GitHub Pages**
- Any static hosting service

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available for educational purposes.

## 🔗 Links

- **Repository:** [https://github.com/Z1TH1Z/Amrutam_Frontend](https://github.com/Z1TH1Z/Amrutam_Frontend)
- **Live Demo:** (Add your deployment URL here)

---

**Note:** This is a frontend-only application. Forms prevent default submission and do not connect to a backend API.
