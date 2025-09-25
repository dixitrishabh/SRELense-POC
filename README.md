# SRELense POC (React Project)

This is a React-based POC (Proof of Concept) dashboard with **3 pages**:
1. **Page 1** -> Team Error Budget (with team cards, incidents, and error budget info).  
2. **Page 2** -> MTTR by Duration (table + bar chart view with date/team filters).  
3. **Page 3** -> Availability by Duration (gauge charts with date filters & pagination).  

The project uses **React, React Router, Axios, and custom CSS**.

---

##  Setup Instructions

Follow these steps to set up the project on a new machine:

### 1. Clone the repository
```bash
git clone <your-repo-link>
cd <your-project-folder>


2. Install dependencies

npm install

3. Start the development server

npm run dev

--------Folder Structure----------
src/
│── App.jsx              # Main app file with Router setup
│── index.css            # Global CSS
│── main.jsx             # Entry point for ReactDOM

├── components/          # Reusable UI components
│   ├── Navbar.jsx       # Navigation bar with links to all 3 pages
│   ├── TeamCard.jsx     # Card component to display team budget, availability & incidents
│   ├── Gauge.jsx        # Small gauge meter (used in Page 1)
│   ├── Gauge2.jsx       # Gauge meter (used in Page 3)
│  

├── pages/               # Page-level components
│   ├── Page1/
│   │   ├── Page1.jsx    # Teams Error Budget dashboard (with API integration & pagination)
│   │   └── Page1.css
│   ├── Page2/
│   │   ├── Page2.jsx    # MTTR by Duration (tables + bar chart)
│   │   └── Page2.css
│   ├── Page3/
│   │   ├── Page3.jsx    # Availability by Duration (gauge meters + pagination)
│   │   └── Page3.css

├── data/                # Local JSON files (for testing / fallback)
│   ├── data.json        # Sample teams data (used in Page 1 initially)
│   ├── data2.json       # Sample MTTR data (used in Page 2)
│   └── data3.json       # Sample gauge availability data (used in Page 3)
