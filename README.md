# Store Rating System

A modern full-stack web application where users can explore stores and provide ratings from 1 to 5. The platform supports multiple roles including Administrator, Store Owner, and Standard User, each with dedicated permissions and dashboards.

This project was developed as part of the Roxiler Systems Technical Coding Assessment to demonstrate scalable backend design, secure authentication, and role-based access control.

---

## About the Project
The Store Rating Platform enables a structured system where users interact with stores through reviews and ratings. The application provides:
- Secure user registration and login.
- Role-based dashboards.
- Store browsing and rating functionality.
- Administrative management tools.
- Analytics visibility for store owners.

---

## Technology Stack
**Frontend:**  
- React, Vite, JavaScript (ES6+), CSS  

**Backend:**  
- Node.js, Express.js  
- Authentication: JWT, bcryptjs  
- Validation: express-validator  
- Security & Middleware: dotenv, cors  

**Database:**  
- MySQL  

---

## System Architecture
1. **Client Layer (React App):** Responsible for UI rendering, routing, and API communication.
2. **Server Layer (Express API):** Handles authentication, business logic, middleware validation, and role authorization.
3. **Data Layer (MySQL Database):** Stores users, stores, and rating information.

---

## Core Features

### Authentication & Security
- JWT-based login system.
- Encrypted passwords using bcryptjs.
- Role-based authorization middleware.
- Input validation for all forms.

### User Roles & Capabilities
**Administrator**
- Create and manage users and stores. 
- View system metrics: 
  - Total users  
  - Total stores  
  - Total ratings  
- Update user details (Name, Email, Role, Address).  
- Manage store information.
- Apply search, sorting, and filters.

**Standard User**
- Create an account and sign in securely. 
- Browse and search stores.  
- Submit ratings from 1 to 5.
- Edit previously submitted ratings.
- Update profile password.

**Store Owner**
- Access store performance dashboard.
- View ratings submitted by customers.
- Monitor overall average rating.
- Update personal account settings.

### Data Validation Rules
- **Name:** Between 20 and 60 characters.
- **Address:** Maximum length of 400 characters.
- **Password:** 8–16 characters, must include at least 1 uppercase & 1 special character  
- **Email:** Must follow valid email format.

---
## ⚙️ Setup & Installation

### 1️⃣ Clone Repository
```bash
git clone https://github.com/teja-86/Roxiler_Full_Stack_Assesment.git
```

### 2️⃣ Backend Setup
```bash
cd Roxiler_Full_Stack_Assesment
cd backend
npm install
```
- Configure `.env`:
  ```env
  DB_HOST=localhost
  DB_USER=root
  DB_PASSWORD=yourpassword
  DB_NAME=store_rating
  JWT_SECRET=your_jwt_secret
  ```
- Create MySQL schema:
  ```sql
  source database/schema.sql;
  ```
- Start server:
  ```bash
  npm start
  ```

### 3️⃣ Frontend Setup
```bash
cd Roxiler_Full_Stack_Assesment
cd frontend
npm install
npm run dev
```

---

