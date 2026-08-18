# 🚗 DriveEase — Car Rental Management System

DriveEase is a modern, fully responsive car rental management system built with React.js. It lets users browse a fleet of vehicles, search and filter cars, view detailed specs, book a car through a validated form, and manage their booking history — all powered by the browser's LocalStorage (no backend required).

---

## ✨ Features

- **Home Page** — hero banner, company intro, featured cars, why-choose-us, services, stats, testimonials, newsletter signup
- **Car Listing** — search by name/brand/model, filter by category, price, fuel type, transmission, seats, rating, and availability, plus sorting (price, newest, rating)
- **Car Details** — image gallery, full specifications, features list, related cars
- **Booking System** — full form with validation (empty fields, email/phone format, return date after pickup date, required terms checkbox), auto-generated booking ID, success modal
- **Booking History** — view, search, and delete past bookings (stored in LocalStorage)
- **Authentication UI** — Login & Signup pages with client-side validation (LocalStorage-based, UI-only Google button)
- **Wishlist & Compare** — heart-toggle to save favorite cars, side-by-side compare list
- **Dark Mode** — theme toggle with preference saved in LocalStorage
- **Responsive Design** — optimized for mobile, tablet, laptop, and desktop
- **Animations** — fade-ins, hover effects, image zoom, skeleton loading, toast notifications
- **404 Page**, **Back to Top button**, **Newsletter subscription**

---

## 🛠️ Technology Stack

- React.js (Vite)
- React Router DOM
- Bootstrap 5 (layout/grid) + custom CSS design system
- React Icons
- Browser LocalStorage (bookings, wishlist, compare list, theme, auth)
- JSON static data (`src/data/cars.json`)

> **Note on data storage:** Per the project brief, this app has no backend server, so it uses LocalStorage + a JSON file for data instead of a database. If you want a real database (e.g. SQLite) later, that requires adding a backend server (Node/Express) since SQLite cannot be accessed directly from browser-side React code — happy to build that as a phase 2 if needed.

---

## 📁 Folder Structure

```
driveease/
├── public/
├── src/
│   ├── assets/              # images/icons
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   ├── SearchBar/
│   │   ├── FilterBar/
│   │   ├── CarCard/
│   │   ├── BookingForm/
│   │   ├── CarDetails/      # CarGallery
│   │   ├── Testimonials/
│   │   ├── WhyChooseUs/
│   │   ├── Newsletter/
│   │   ├── Loader/
│   │   ├── DarkModeToggle/
│   │   └── BackToTop/
│   ├── pages/
│   │   ├── Home/
│   │   ├── Cars/
│   │   ├── CarDetailsPage/
│   │   ├── Booking/
│   │   ├── BookingHistory/
│   │   ├── About/
│   │   ├── Contact/
│   │   ├── Login/
│   │   ├── Signup/
│   │   └── NotFound/
│   ├── data/
│   │   └── cars.json        # 20 cars with full specs
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   └── useScrollTop.js
│   ├── context/
│   │   ├── DarkModeContext.jsx
│   │   ├── ToastContext.jsx
│   │   └── CarsContext.jsx
│   ├── utils/
│   │   ├── localStorage.js  # bookings, wishlist, compare, theme, auth helpers
│   │   └── validators.js    # form validation helpers
│   ├── styles/
│   │   └── global.css       # design tokens, theme, animations
│   ├── App.jsx               # routes
│   └── main.jsx               # providers + entry point
├── index.html
├── package.json
└── README.md
```

---

## 🚀 Installation & Setup

1. **Extract the zip** and open the `driveease` folder in VS Code.
2. Open a terminal in that folder and install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (usually `http://localhost:5173`).

5. To build for production:

   ```bash
   npm run build
   npm run preview
   ```

---

## 🎨 Color Theme

| Purpose    | Color     |
|------------|-----------|
| Primary    | `#0D6EFD` |
| Secondary  | `#212529` |
| Accent     | `#FFC107` |
| Background | `#F8F9FA` |
| Cards      | `#FFFFFF` |
| Radius     | `15px`    |

Dark mode uses an equivalent dark palette, toggled via the navbar and persisted in LocalStorage.

---

## 📸 Screenshots

_Add screenshots here after running the app locally, e.g.:_

- `screenshots/home.png`
- `screenshots/cars.png`
- `screenshots/car-details.png`
- `screenshots/booking.png`

---

## 🔮 Future Improvements

- Connect to a real backend (Node/Express) with a database (PostgreSQL/SQLite/MongoDB) for persistent, multi-device bookings and real authentication
- Payment gateway integration for online payments
- Admin dashboard for fleet and booking management
- Real Google Maps embed on the Contact page
- Email/SMS booking confirmations
- User reviews and ratings system

---

## 📄 License

This project was built for educational/portfolio purposes. Car images are sourced from Unsplash (free to use).
