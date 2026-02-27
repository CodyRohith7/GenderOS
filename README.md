<div align="center">
  <img src="https://via.placeholder.com/150/000000/FFFFFF/?text=GenderOS" alt="GenderOS Logo" width="150" height="150">
  <br/>
  <h1>GenderOS</h1>
  <p><strong>The world's first AI-powered operating system that diagnoses, quantifies, and actively rewrites harmful gender arrangements.</strong></p>
  <p>
    <a href="#features">Features</a> · 
    <a href="#quick-start">Quick Start</a> · 
    <a href="#project-structure">Architecture</a> · 
    <a href="#installation">Installation</a> · 
    <a href="#demo-mode">Demo Mode</a>
  </p>
</div>

<hr/>

## 🌟 Overview

GenderOS is a revolutionary platform designed to identify and quantify the invisbilized labor and systemic biases inherent in modern gender arrangements. By using an advanced Conversational AI Diagnostic tool, GenderOS extracts nuanced signals of unpaid care burdens, restrictive social norms, safety risks, and lost opportunities, providing both individual users and institutions with actionable, data-driven insights to foster equity.

---

## ✨ Features

- **🗣️ Conversational Chat Diagnostic:** An interactive, conversational survey interface that seamlessly guides users through a comprehensive assessment of their time, responsibilities, and challenges.
- **📊 Real-time Scoring Engine:** Employs advanced logic to calculate individualized scores in four key dimensions:
  - 🕒 **Unpaid Care Burden**
  - ⛓️ **Normative Pressure**
  - 🛡️ **Safety & Mobility Risk**
  - 📉 **Opportunity Loss Gap**
- **📈 Personal Dashboards:** Visualizations of an individual's unique systemic burden, helping to validate personal struggles through empirical data.
- **🏢 Institutional View (Admin Dashboard):** Aggregated analytics and demographic insights for organizations, featuring automatically generated AI policy recommendations mapped directly to the community's most critical burden areas.
- **🚀 Demo Mode Ready:** Pre-configured data seeding script specifically built for hacking, presentations, and rapid deployment. 

---

## 🛠️ Tech Stack

### Frontend (Next.js)
- **Framework:** Next.js 16 (App Router)
- **Styling:** TailwindCSS
- **Components:** Radix UI components via `lucide-react`
- **Charting:** Recharts
- **Icons:** Lucide-React

### Backend (FastAPI)
- **Framework:** FastAPI (Python 3.9+)
- **Database:** SQLite with SQLAlchemy ORM
- **CORS & Middleware:** Configured for seamless cross-origin integration with the frontend.

---

## 🚀 Quick Start (Windows Only)

For evaluating the project quickly locally, you can use the built-in batch script which automatically installs dependencies, seeds the database with demo values, and spins up both the frontend and backend servers.

```bash
run_dev.bat
```
- Frontend will run on: `http://localhost:3000`
- Backend API will run on: `http://localhost:8000`
- API Documentation (Swagger): `http://localhost:8000/docs`

---

## 💻 Manual Installation

Ensure you have **Python 3.9+** and **Node.js 18+** installed before proceeding.

### 1. Clone the repository

```bash
git clone https://github.com/CodyRohith7/GenderOS.git
cd GenderOS
```

### 2. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd backend

# Install required Python packages
pip install -r requirements.txt

# Run the API server with reload enabled
uvicorn main:app --reload
```

### 3. Frontend Setup

Open a *new* terminal window and navigate to the frontend directory:

```bash
cd frontend

# Install Node.js dependencies
npm install

# Start the Next.js development server
npm run dev
```

---

## 🔮 Demo Mode (Seeding Data)

To visualize the power of the **Institutional Dashboard** immediately without manually running hundreds of diagnostic surveys, you can run the demo script. This will populate your SQLite database with 150+ realistic anonymized survey records.

To seed the database manually, run the following from the **project root**:

```bash
python -m backend.seed_data
```
*Note: Make sure your `uvicorn` server is restarted after seeding to reflect aggregate data properly on the frontend.*

---

## 📁 Project Structure

```text
GenderOS/
├── backend/                  # Python/FastAPI Backend Services
│   ├── database.py           # SQLite connection and session management
│   ├── main.py               # FastAPI entry point, CORS, routing
│   ├── models.py             # SQLAlchemy DB schemas
│   ├── requirements.txt      # Python dependencies
│   ├── routers/              # API Endpoints (surveys, analytics, users)
│   ├── schemas.py            # Pydantic validation models
│   └── seed_data.py          # Script for pre-populating Demo Mode DB
├── frontend/                 # Next.js Frontend App
│   ├── package.json          # Node dependencies and scripts
│   ├── src/
│   │   ├── app/              # Next.js App Router pages (Home, Admin, Chat)
│   │   ├── components/       # Reusable React components (Charts, UI, Layout)
│   │   └── data/             # Static configurations and constants
│   ├── public/               # Static assets (images, icons)
│   └── tailwind.config.ts    # Tailwind CSS styling configuration
├── run_dev.bat               # Automated startup script for Windows developers
└── README.md                 # Project documentation
```

---

<div align="center">
  <p>Built with ❤️ to redefine systemic bias into actionable technical solutions.</p>
</div>
