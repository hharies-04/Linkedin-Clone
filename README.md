# LinkedIn Clone - Premium Professional Network

A premium, high-fidelity LinkedIn clone featuring full single-page application (SPA) navigation, light/dark themes, an interactive feed with likes and comments, professional jobs board, network growth simulation, notifications filters, and a real-time messaging chat bot.

This project is built purely using vanilla web technologies, optimized for responsiveness, speed, and premium aesthetics.

---

## 🎨 Design System & Color Palette

The styling of this clone is customized with a modern steel-blue and slate-gray theme configuration:
- **Primary / Brand Accent Color**: `#446A9B` (Steel Blue)
- **Secondary Accent / Text Link Color**: `#9FAAB0` (Slate Gray)
- **Typography**: 
  - Header & Display Nodes: `Outfit` (Google Font)
  - Body Content & Form Fields: `Inter` (Google Font)

---

## 🚀 Key Features

1. **SPA Routing & Page Swapping**: Clicking navigation items (Home, Network, Jobs, Messaging, Notifications, Profile) swaps active containers in the DOM instantly without reloading the page.
2. **Light / Dark Mode Toggle**: Custom color variables defined inside `styles.css` switch seamlessly with a header button click. Preferences are persisted using `localStorage`.
3. **Interactive Feed Engine**:
   - Create post modal with text area input validation.
   - Professional photo attachment modal (select workspace, dashboard, or banner templates).
   - Dynamic post insertion at the top of the feed.
   - Post likes toggling and dynamic comments addition.
4. **My Network Simulation**:
   - Manage pending connection invites (accepting grows connections count globally, declining removes card).
   - "People you may know" recommendation grids with toggle connection states.
5. **Careers Jobs Board**:
   - Real-time job filtering by typing inside title or location search fields.
   - Filter chips (Remote, Hybrid, Full-time) to narrow down listings.
   - "Easy Apply" modal submitting form details with interactive toast confirmations.
6. **Integrated Messaging Thread**:
   - Multi-chat thread panel (both full-screen panel and collapsible bottom corner drawer).
   - Automated smart mock replies triggered 1.5 seconds after a user sends a message.
7. **Curated News & Notifications**:
   - Expandable LinkedIn News feed showing active professional trends.
   - Notifications dashboard with read/unread toggle states and categories filtering.

---

## 📂 Project Structure

```text
LinkedIn/
├── assets/                    # Professional high-res graphics
│   ├── avatar_user.png        # User avatar (Alex Morgan)
│   ├── profile_banner.png     # Minimalist tech gradient banner
│   ├── avatar_sarah.png       # Sarah Jenkins profile avatar
│   ├── post_image_1.png       # Minimalist coding workspace post image
│   └── post_image_2.png       # Analytics dashboard mock post image
├── index.html                 # Semantic HTML skeleton & icons
├── styles.css                 # Custom variables theme stylesheet
├── app.js                     # SPA routing controller and data store
└── README.md                  # Project documentation (this file)
```

---

## 🛠️ How to Access & Run Locally

As this application is designed around client-side vanilla code, there are no dependencies to install:

### Method 1: Direct File Access
1. Navigate to the project root directory.
2. Double-click [index.html](file:///c:/Users/Asus/OneDrive/Desktop/HTML%20WEBSITES/LinkedIn/index.html) to run it directly inside your preferred modern web browser.

### Method 2: Local Web Server (Recommended)
To run the clone inside a local server environment:
- **VS Code**: Install and click "Go Live" using the *Live Server* extension.
- **Python**: Run `python -m http.server 8000` in your shell within the directory, and navigate to `http://localhost:8000`.
- **NodeJS**: Install `http-server` globally (`npm install -g http-server`) and run `http-server .` in the directory.
