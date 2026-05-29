# TrackFlow — Time Log Management System

A full-stack CRUD application for tracking time spent on prospects/clients. Log effort hours per resource, filter by prospect, and view summarized totals — all in a clean dark-themed UI.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 19, Vite 6, Axios           |
| Backend   | Node.js, Express 5                |
| Database  | MongoDB, Mongoose 8               |
| Styling   | Plain CSS (glassmorphism theme)   |

---

## Project Structure

```
trackflow/
├── my-react-app/               # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dialog.jsx          # Modal wrapper
│   │   │   ├── TimeLogForm.jsx     # Add / Edit form
│   │   │   ├── TimeLogTable.jsx    # Logs data table
│   │   │   └── ProspectSummary.jsx # Aggregated summary table
│   │   ├── services/
│   │   │   └── TimeLogService.js   # Axios API calls
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
└── time-log-backend/           # Backend (Express REST API)
    ├── controllers/
    │   └── timelog.controller.js
    ├── models/
    │   └── timelog.model.js
    ├── routes/
    │   └── timelog.routes.js
    ├── server.js
    ├── .env.example
    └── package.json
```

---

## Features

- **Add / Edit / Delete** time log entries
- **Search** across prospect name, resource, and remarks
- **Filter** logs by prospect using a dropdown
- **Prospect Summary** table with aggregated total hours and status badges
- **Stat cards** showing total logs, total hours, unique prospects, and active count
- Status badges: Active, On Hold, Completed, Zero, Unknown

---

## Getting Started (Local)

### Prerequisites

- Node.js v18+
- MongoDB running locally (`mongod`)

### 1. Clone the repo

```bash
git clone https://github.com/your-username/trackflow.git
cd trackflow
```

### 2. Set up the Backend

```bash
cd time-log-backend
npm install
```

Create a `.env` file:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/timelogdb
PORT=5000
```

Start the server:

```bash
npm start
# Server running on http://localhost:5000
```

### 3. Set up the Frontend

```bash
cd my-react-app
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Start the dev server:

```bash
npm run dev
# App running on http://localhost:5173
```

---

## API Endpoints

Base URL: `/api/timelogs`

| Method | Endpoint     | Description        |
|--------|--------------|--------------------|
| GET    | `/`          | Get all time logs  |
| POST   | `/`          | Create a time log  |
| PUT    | `/:id`       | Update a time log  |
| DELETE | `/:id`       | Delete a time log  |

### Time Log Schema

```json
{
  "date": "2025-06-24",
  "name": "Sobha Realty",
  "resourceName": "Abhinandana",
  "effortHours": 4,
  "remarks": "Checklist Configuration",
  "startDate": "2025-01-10",
  "onboardedDate": "2025-02-01",
  "status": "Active"
}
```

`status` accepts: `Active` | `On Hold` | `Completed` | `Zero` | `Unknown`

---

