# User Management POC

Full-stack User Management POC with **React** (Vite), **Spring Boot**, **PostgreSQL**, **JWT** authentication, and **RBAC** (USER / ADMIN).

## Tech Stack

- **Frontend:** React 19 (Vite), React Router, Axios, functional components + hooks
- **Backend:** Spring Boot 4, Spring Security, JWT (JJWT), JPA/Hibernate, Lombok
- **Database:** PostgreSQL
- **Auth:** JWT (BCrypt password hashing, token expiration, stateless)

## Roles

- **USER:** Own profile, view product list. Cannot access other users or admin actions.
- **ADMIN:** All users CRUD, product CRUD, view all profiles.

## Quick Start

### 1. Database

```sql
CREATE DATABASE user_management_db;
```

Configure `src/main/resources/application.properties`: set `spring.datasource.password` (and username if needed).

### 2. Backend

```bash
mvn spring-boot:run
```

API: **http://localhost:8080**

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

App: **http://localhost:5173**

Set API URL via env (optional): create `frontend/.env` with:

```
VITE_API_URL=http://localhost:8080
```

### 4. First admin (optional)

1. Register a user via the app (they get role USER).
2. In PostgreSQL: `UPDATE users SET role_id = 2 WHERE email = 'your@email.com';` (role_id 2 = ADMIN).

## Project Structure

```
usermanagement/
├── src/main/java/.../usermanagement/
│   ├── UserManagementApplication.java
│   ├── config/          # SecurityConfig, CORS
│   ├── controller/      # Auth, User, Product
│   ├── dto/             # Request/response DTOs
│   ├── exception/       # GlobalExceptionHandler, ErrorResponse
│   ├── model/          # User, Role, Product
│   ├── repository/     # JPA repositories
│   ├── security/       # JWT util, filter, UserDetails
│   └── service/        # UserService, ProductService
├── src/main/resources/
│   ├── application.properties
│   └── data.sql        # Seed roles (USER, ADMIN)
└── frontend/
    ├── src/
    │   ├── api/        # axios instance, authApi, usersApi, productsApi
    │   ├── components/ # Button, Input, Card, Spinner, Alert, Layout, Navbar
    │   ├── context/    # AuthContext
    │   ├── hooks/      # useAuth
    │   ├── pages/      # Home, Login, Register, Dashboard, Profile, ProductList, Admin*
    │   ├── routes/     # ProtectedRoute, RoleRoute
    │   └── utils/      # constants (API URL, token key)
    └── .env.example
```

## API Overview

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/users/me` | Authenticated |
| GET | `/api/users/{id}` | Self or ADMIN |
| GET | `/api/users` | ADMIN |
| POST/PUT/DELETE | `/api/users/*` | ADMIN |
| GET | `/api/products`, `/api/products/{id}` | Public |
| POST/PUT/DELETE | `/api/products/*` | ADMIN |

## Configuration

- **JWT:** `jwt.secret`, `jwt.expiration-ms` in `application.properties` (or env `JWT_SECRET`, `JWT_EXPIRATION_MS`).
- **CORS:** Allowed origins in `SecurityConfig` (localhost:5173, 3000). Adjust for production.

## MERN → Spring Boot

| MERN | Spring Boot |
|------|-------------|
| package.json | pom.xml |
| Express routes | @RestController |
| Mongoose schema | @Entity |
| .env | application.properties |
| JWT middleware | JwtAuthFilter + SecurityConfig |
