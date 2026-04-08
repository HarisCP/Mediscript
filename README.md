# MediScript — Telemedicine Prescription Management System

A full-stack MERN web application for managing telemedicine prescription records.

## Domain
**Telemedicine Prescription Management** — Search and update prescription records using **Prescription ID** and **Patient ID**. Fields such as follow-up date and pharmacy preference can only be changed when the prescription status is **"open"**.

---

## Tech Stack
- **Frontend:** ReactJS, React Router v6, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Atlas)
- **Integration:** RESTful APIs, Sessions, Cookies

---

## Project Structure
```
telemedicine/
├── backend/
│   ├── models/
│   │   └── Prescription.js       # MongoDB schema
│   ├── routes/
│   │   └── prescriptions.js      # REST API routes
│   ├── middleware/
│   │   └── validation.js         # Server-side validation + error handling
│   ├── server.js                 # Express entry point
│   ├── seed.js                   # Database seeder
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── pages/
    │   │   ├── HomePage.js        # Home page with navigation
    │   │   ├── SearchPage.js      # Input form (client-side validation)
    │   │   ├── DetailsPage.js     # Record display page
    │   │   ├── UpdatePage.js      # Update form (editable fields only)
    │   │   ├── SuccessPage.js     # Success result page
    │   │   └── FailurePage.js     # Failure / error page
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

---

## Setup & Run Instructions

### Prerequisites
- Node.js v18+ installed
- npm v9+ installed
- Internet connection (for MongoDB Atlas)

---

### Step 1 — Install Backend Dependencies
```bash
cd telemedicine/backend
npm install
```

### Step 2 — Seed the Database
```bash
npm run seed
```
This inserts 6 sample prescription records into MongoDB Atlas.

**Sample records created:**
| Prescription ID | Patient ID | Status    |
|----------------|------------|-----------|
| RX-2025-001    | PAT-1001   | open      |
| RX-2025-002    | PAT-1002   | closed    |
| RX-2025-003    | PAT-1003   | open      |
| RX-2025-004    | PAT-1004   | dispensed |
| RX-2025-005    | PAT-1005   | open      |
| RX-2025-006    | PAT-1006   | open      |

### Step 3 — Start the Backend Server
```bash
npm start
```
Backend runs at: **http://localhost:5000**

---

### Step 4 — Install Frontend Dependencies
Open a **new terminal**:
```bash
cd telemedicine/frontend
npm install
```

### Step 5 — Start the Frontend
```bash
npm start
```
Frontend runs at: **http://localhost:3000**

---

## Application Workflow

1. Visit **http://localhost:3000**
2. Click **"Search Prescription"**
3. Enter a **Prescription ID** (e.g., `RX-2025-001`) and **Patient ID** (e.g., `PAT-1001`)
4. System validates inputs client-side → sends to server → validates server-side
5. If found, the complete record is displayed
6. If prescription status is **"open"** → Edit button appears
7. Update **Follow-Up Date**, **Pharmacy Preference**, and **Notes**
8. System checks business rules → saves → shows Success or Failure page

---

## Business Rules
- Updates are **only allowed** when `status === "open"`
- `closed`, `dispensed`, `expired` records are **read-only**
- Non-editable fields: patient name, doctor, diagnosis, medications, issued date, status

## Validation
- **Client-side (JavaScript):** Format check for IDs, date validation, max length
- **Server-side (Express middleware):** Re-validates all inputs using custom error classes

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/prescriptions/search` | Search by Prescription ID + Patient ID |
| PUT  | `/api/prescriptions/update/:id` | Update editable fields |
| GET  | `/api/prescriptions/all` | List all records (dev only) |
| GET  | `/api/health` | Health check |
