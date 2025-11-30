# Hospital Management System (HMS)

A comprehensive, multi-tenant, cloud-enabled Hospital Management System built with the MERN stack (MongoDB, Express, React, Node.js). This system allows hospitals to self-register, manage their operations, and maintain a complete patient lifecycle with robust role-based access control (RBAC).

## 🚀 Key Features

### 🏢 Multi-Tenancy
- **Hospital Self-Registration**: Hospitals can register themselves to create a dedicated workspace.
- **Data Isolation**: Each tenant (hospital) gets a **dedicated database** for strict data security and isolation.

### 🔐 Security & Authentication
- **JWT Authentication**: Secure login with JSON Web Tokens.
- **Role-Based Access Control (RBAC)**: Granular permissions for different roles:
  - `SUPER_ADMIN` (Platform Owner)
  - `HOSPITAL_ADMIN` (Hospital Manager)
  - `DOCTOR`
  - `NURSE`
  - `RECEPTIONIST`
  - `PHARMACIST`
  - `PATIENT`

### 🏥 Patient Management
- **Registration**: Capture detailed patient demographics and emergency contacts.
- **Patient List**: Searchable and filterable list of all registered patients.
- **Medical History**: Track patient visits and history.

### 💊 Prescription Management
- **Digital Prescriptions**: Doctors can create digital prescriptions with dynamic medicine entry.
- **Medicine Database**: Add multiple medicines with dosage, frequency, and instructions.
- **Printable View**: Generate printer-friendly prescription formats.

### 📊 Dashboard
- **Real-time Statistics**: View total patients, doctors, and appointments at a glance.
- **Role-Specific Views**: Dashboard content adapts based on the logged-in user's role.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite), TypeScript, Material UI (MUI) v7
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose) with Dynamic Database Switching
- **State Management**: React Context API
- **Routing**: React Router v7

---

## 📂 Project Structure

The project follows a **monorepo** structure:

```
/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # Auth & Global State
│   │   ├── pages/          # Application Pages
│   │   └── services/       # API Integration (Axios)
│   └── ...
├── server/                 # Node.js Backend
│   ├── src/
│   │   ├── controllers/    # Request Handlers
│   │   ├── middlewares/    # Auth & RBAC Middleware
│   │   ├── models/         # Mongoose Schemas
│   │   └── routes/         # API Routes
│   └── ...
└── README.md
```

---

## ⚡ Getting Started

### Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB** (Local or Atlas connection string)

### 1. Backend Setup

1.  Navigate to the server directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `server` directory:
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/hms_core
    JWT_SECRET=your_super_secret_key_change_this
    CLIENT_URL=http://localhost:5173
    ```
4.  Start the server:
    ```bash
    npm run dev
    ```

### 2. Frontend Setup

1.  Navigate to the client directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open your browser at `http://localhost:5173`.

---

## 📖 Usage Guide

### 1. Register a Hospital (Tenant)
- Use an API tool (like Postman) or the future landing page to hit `POST /api/tenants/register`.
- **Payload**:
  ```json
  {
    "name": "General Hospital",
    "address": "123 Health St",
    "adminEmail": "admin@generalhospital.com",
    "adminPassword": "password123"
  }
  ```
- This creates the tenant and the initial **Hospital Admin**.

### 2. Login
- Go to the Frontend Login Page.
- Enter the **Tenant ID** (received from registration), **Email**, and **Password**.

### 3. Manage Users
- Log in as **Hospital Admin**.
- Navigate to **Users** to create Doctors, Nurses, etc.

### 4. Doctor Workflow
- Log in as a **Doctor**.
- Go to **Patients** -> Register a new Patient.
- Go to **Prescriptions** -> Create a Prescription for that patient.

---

## 🚀 Deployment

### Backend (Render/Heroku/Railway)
- Set Environment Variables: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`.
- Build Command: `npm install`
- Start Command: `npm start`

### Frontend (Vercel/Netlify)
- Set Environment Variable: `VITE_API_URL` (Your deployed backend URL).
- Build Command: `npm run build`
- Output Directory: `dist`

---

## 📄 License

This project is licensed under the MIT License.
