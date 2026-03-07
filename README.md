# 🥗 Smart Food Donation Platform

A full-stack, real-time web application engineered to bridge the gap between surplus food and starvation. This platform seamlessly connects local restaurants (donors) with nearby NGOs (receivers), ensuring that excess food reaches those in need rather than ending up in landfills.

## 🚀 Live Demo
*(Placeholder: Add your live Vercel/Railway link here once deployed)*

## ✨ Key Features

* **Role-Based Access Control (RBAC):** Secure, distinct dashboards for three user types: 
  * **Restaurants:** Post surplus food, track donation history, and monitor statuses.
  * **NGOs:** View available food within a dynamic radius, claim donations, and schedule pickups.
  * **Admins:** Global platform monitoring, statistics overview, and user account approval workflow.
* **Geospatial Matching:** Utilizes the **Haversine formula** at the database layer to calculate exact distances between NGOs and restaurants, allowing NGOs to filter donations by a precise kilometer radius.
* **Stateless Authentication:** Fully secured RESTful APIs using **JSON Web Tokens (JWT)** and Spring Security.
* **Modern UI/UX:** Responsive, component-based frontend built with React and styled rapidly with Tailwind CSS.

## 🛠️ Tech Stack

**Frontend:**
* React.js (Vite)
* Tailwind CSS
* React Router DOM (Protected Routes)
* Axios (with HTTP Interceptors for JWT attachment)

**Backend:**
* Java 17+
* Spring Boot 3
* Spring Security (JWT-based Auth)
* Spring Data JPA / Hibernate

**Database:**
* MySQL (Relational Data, Geospatial Queries)

---

## ⚙️ Local Installation & Setup

To run this project locally, you will need **Java 17+**, **Node.js**, and **MySQL** installed on your machine.

### 1. Database Setup
Create a new MySQL database for the application:
```sql
CREATE DATABASE food_donation_db;
2. Backend Setup (Spring Boot)
Clone the repository.

Navigate to the backend directory.

Open src/main/resources/application.properties and update your database credentials:

Properties
spring.datasource.url=jdbc:mysql://localhost:3306/food_donation_db
spring.datasource.username=root
spring.datasource.password=your_password
Run the application using Maven or your IDE. The server will start on http://localhost:8080.
(Note: A Master Admin account is automatically seeded on the first run).

3. Frontend Setup (React/Vite)
Open a new terminal and navigate to the frontend directory:

Bash
cd food-donation-frontend
Install the dependencies:

Bash
npm install
Start the Vite development server:

Bash
npm run dev
Open your browser and navigate to http://localhost:5173.