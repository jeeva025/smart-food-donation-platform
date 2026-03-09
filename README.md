# 🍲 Smart Food Donation Platform

## 📖 Overview

The **Smart Food Donation Platform** is a full-stack, enterprise-grade
web application built to bridge the gap between food donors and those in
need.

This project demonstrates a **complete cloud-hosted architecture**
featuring a React frontend, a containerized Spring Boot backend, and a
secure MySQL cloud database.

It includes a **frictionless, custom-built JWT authentication flow** and
addresses modern deployment challenges such as **CORS configuration,
dynamic port binding, and Single Page Application (SPA) routing**.

------------------------------------------------------------------------

# 🚀 Tech Stack

### Frontend

-   React.js\
-   Vite\
-   React Router

### Backend

-   Java 17\
-   Spring Boot 3\
-   Spring Data JPA\
-   Spring Security

### Database

-   MySQL (Hosted on Aiven Cloud)

### Authentication

-   JSON Web Tokens (JWT)

### Deployment

-   Vercel (Frontend)\
-   Render (Backend)

------------------------------------------------------------------------

# ✨ Key Features

### 🔐 Stateless JWT Authentication

Secure registration and login system using encoded **JSON Web Tokens**.

### ⚡ Frictionless Onboarding

Users are automatically approved during registration to streamline
**portfolio review and testing**.

### ☁️ Cloud-Native Database

Persistent storage using a **live Aiven MySQL cloud database**,
completely decoupled from the application server.

### 🔑 Secure Environment Configuration

Sensitive credentials such as **database passwords and JWT secrets** are
stored using environment variables instead of source code.

### 🌐 Production-Ready SPA Routing

Custom `vercel.json` configuration prevents **404 errors when refreshing
pages** in a deployed React application.

### 🔗 Configured CORS Policy

Explicit cross-origin configuration allowing secure communication
between: - Vercel frontend - Render backend

------------------------------------------------------------------------

# 🛠️ Local Development Setup

## Prerequisites

-   Java 17+
-   Node.js & npm
-   MySQL Workbench (or any SQL client)
-   Git

------------------------------------------------------------------------

# 1️⃣ Backend Setup (Spring Boot)

Clone the repository and navigate to the backend directory.

Configure the following **environment variables** in your IDE (IntelliJ
/ Eclipse):

    DB_PASSWORD=your_aiven_database_password
    JWT_SECRET=your_256_bit_secret_key

Run the application:

    FooddonationApplication.java

The backend server will start at:

    http://localhost:8080

------------------------------------------------------------------------

# 2️⃣ Frontend Setup (React)

Navigate to the frontend directory.

### Install dependencies

``` bash
npm install
```

### Create `.env` file

Add your local backend API URL:

    VITE_API_BASE_URL=http://localhost:8080/api/v1

### Start the development server

``` bash
npm run dev
```

------------------------------------------------------------------------

# 📡 API Endpoints (Authentication)

  ----------------------------------------------------------------------------------------------------------------------
  Method            Endpoint                  Description       Request Body
  ----------------- ------------------------- ----------------- --------------------------------------------------------
  POST              `/api/v1/auth/register`   Register a new    `{ "name": "...", "email": "...", "password": "..." }`
                                              user              

  POST              `/api/v1/auth/login`      Authenticate user `{ "email": "...", "password": "..." }`
                                              and return JWT    
  ----------------------------------------------------------------------------------------------------------------------

------------------------------------------------------------------------

# ☁️ Deployment Architecture

### Frontend

Deployed using **Vercel** with a custom rewrite rule to support **React
Router history APIs**.

### Backend

Deployed as a **Render Web Service** using dynamic port binding:

    ${PORT:8080}

This ensures compatibility with **Render's health check requirements**.

### Database

Hosted on **Aiven MySQL Cloud**, using a connection string without
hardcoded credentials for enhanced security.
