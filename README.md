# NAVIRA – Full-Stack E-Commerce Website

NAVIRA is a full-stack e-commerce web application designed to provide a smooth online shopping experience. It includes customer shopping features, administrator product management, order tracking, and customer support.

## Technology Stack

### Frontend
- React.js
- JavaScript
- Vite
- HTML5
- CSS3

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- REST APIs

### Database
- MySQL

### Development Tools
- Visual Studio Code
- Eclipse IDE
- MySQL Workbench
- Git and GitHub

## Main Features

### Customer Features
- Customer registration and login
- Browse available products
- View product details
- Add products to cart
- Checkout and place orders
- View order history
- Track order status
- Cancel eligible orders
- Contact customer support

### Administrator Features
- Secure administrator login
- Add new products
- Edit existing products
- Delete products
- Activate or deactivate products
- Manage customer orders
- Update order status
- View and respond to customer support requests

## Project Structure

```text
NAVIRA/
│
├── backend/
│   └── novacart-api/
│       ├── src/
│       └── pom.xml
│
├── database/
│   └── schema.sql
│
├── web/
│   └── navira-web/
│       ├── src/
│       ├── package.json
│       └── vite.config.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Requirements

Install the following software:

- JDK 21
- Node.js LTS
- MySQL Server
- MySQL Workbench
- Eclipse IDE
- Visual Studio Code

### 2. Database Setup

1. Open MySQL Workbench.
2. Open `database/schema.sql`.
3. Execute the SQL script.
4. Verify that the `navira` database is available.

### 3. Backend Setup

1. Open Eclipse.
2. Import the existing Maven project.
3. Select `backend/novacart-api`.
4. Configure your database connection using environment variables.
5. Run `NovacartApiApplication.java` as a Spring Boot application.

The backend runs locally on:

`http://localhost:8083`

API base URL:

`http://localhost:8083/api`

### 4. Frontend Setup

1. Open the `web/navira-web` folder in VS Code.
2. Open the terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local development URL displayed in your terminal.

## Environment Configuration

Configure the following environment variables for the backend:

```text
DB_URL
DB_USERNAME
DB_PASSWORD
```

Configure the frontend API URL using:

```text
VITE_API_BASE_URL
```

Use `.env.example` as a reference where available.

Never commit actual passwords, API keys, invitation codes, or other private credentials to GitHub.

## Security Notes

- Use strong administrator credentials.
- Store passwords securely.
- Keep database credentials in environment variables.
- Restrict administrator access.
- Configure HTTPS and production CORS settings before deployment.
- Never publish real customer information.
- Disable public administrator registration in production.

## Future Improvements

- Online payment gateway integration
- Product reviews and ratings
- Wishlist functionality
- Email notifications
- Improved analytics dashboard
- Production deployment

## Project Information

**Project Name:** NAVIRA

**Project Type:** Full-Stack E-Commerce Web Application

**Frontend:** React.js

**Backend:** Java Spring Boot

**Database:** MySQL

---

Developed as a full-stack e-commerce project.