# NAVIRA — Full-stack e-commerce website + mobile starter

A full-stack shopping application with a React + JavaScript website, Java Spring Boot REST API, MySQL database, customer account area, protected admin dashboard, product catalogue, cart, checkout, order tracking and animated violet/indigo UI.

## Technology
- Website: React 18 + TypeScript + Vite + Framer Motion
- Backend: Java 21 + Spring Boot 3.5 + Spring Data JPA + Spring Security password encoder
- Database: MySQL 8
- API: REST at `http://localhost:8083/api`
- Mobile starter: Expo / React Native (`mobile/novacart-mobile`)
- IDEs: VS Code for frontend; Eclipse for backend

## 1. Before you start (Windows)
Install:
1. JDK 21 (use JDK 21 for this project; select it as the Installed JRE in Eclipse).
2. Eclipse IDE for Enterprise Java and Web Developers or Spring Tools for Eclipse.
3. Node.js LTS and VS Code.
4. MySQL Server 8 and MySQL Workbench.

Check in PowerShell:
```powershell
java -version
node -v
npm -v
```

## 2. Create the database from scratch
If you are intentionally starting fresh, you can delete the old `navira` first in MySQL Workbench. Then open `database/schema.sql` and execute the complete script.

The database is named `navira`. The user/registration table is **`store_users`** and its role column is **`role`**. It stores `USER` or `ADMIN`. The `support_messages` table is included in the SQL script. The other tables (`categories`, `products`, and `store_orders`) are created/updated by Hibernate when the backend starts.

Useful verification queries:
```sql
USE navira;
SHOW TABLES;
DESCRIBE store_users;
SELECT id, name, email, role FROM store_users;
```

## 3. Configure and run the backend in Eclipse
1. Eclipse → File → Import → Maven → Existing Maven Projects.
2. Browse to `NAVIRA/backend/novacart-api` and finish.
3. Open `src/main/resources/application.properties`.
4. Set the MySQL username/password if needed. Defaults are username `root` and password from environment variable `DB_PASSWORD` (blank if not set).
5. Run `NovacartApiApplication.java` as Spring Boot App.
6. Check `http://localhost:8083/api/health`.

The JDBC URL creates the database if it does not exist. Hibernate creates/updates the remaining tables. Do not change `spring.jpa.hibernate.ddl-auto=update` while developing this local demo.

### Seeded administrator account
On first startup, a development admin is inserted if this email does not already exist:
- Email: `admin@navira.in`
- Password: `Admin@123`
- Role in MySQL: `ADMIN`

Change the seeded password before any shared/public deployment. You can override it with environment variables `NAVIRA_ADMIN_EMAIL` and `NAVIRA_ADMIN_PASSWORD` before the first startup.

## 4. Run the website in VS Code
1. Open `NAVIRA/web/navira-web` in VS Code.
2. Open Terminal → New Terminal.
3. Run:
```powershell
npm install
npm run dev
```
4. Open `http://localhost:5173`.

The frontend API URL defaults to `http://localhost:8083/api`. To change it, copy `.env.example` to `.env`, edit `VITE_API_BASE_URL`, and restart Vite.

## 5. Registration and roles
The registration form provides a role selector:
- **Customer / User** → saved in `store_users.role` as `USER`.
- **Administrator** → saved as `ADMIN` only when the administrator invitation code is valid.

The local development invitation code is:
```text
LOCAL-NOVA-ADMIN-2026
```

The backend validates this code; changing the role in browser tools or sending a modified API request does not bypass the check. Change the code for your own local use by setting the environment variable `NAVIRA_ADMIN_REGISTRATION_CODE` before starting Eclipse. For a real public deployment, disable public admin registration and provision admins through a private administrative process; never use the local demo code in production.

After successful registration/login, the app automatically opens the correct workspace:
- `USER` → Customer Portal (orders, profile, order tracking)
- `ADMIN` → Admin Portal (product management and order fulfilment)

Backend endpoints also check the stored role. Hiding a button in React is not the security boundary.

## 6. Order placement fix
The checkout request sends delivery address, phone, payment method, total and line items. The backend obtains the customer's name/email from the logged-in session. It no longer incorrectly requires a `customerName` field that the checkout did not send — the mismatch caused the generic “Order service is unavailable” checkout message.

The browser uses an HTTP session cookie (`withCredentials: true`). Keep the backend running while testing checkout. COD is a local demo flow; UPI/card are display options only and are not real payment processing until a gateway is integrated.

## 7. Included functionality
- Customer/admin role selection at registration with server-side admin invitation-code validation
- BCrypt password hashing and session-based login/logout
- Role-aware customer and admin workspaces
- MySQL-backed product catalogue and sample product/category seeding
- Cart and checkout UI
- Authenticated order placement, customer order history and cancellation
- Admin product create/edit/delete and order status management
- Responsive violet/indigo theme, animated drawers/modals and product hover effects

## 8. Important deployment notes
This is a local development/demo project. Before public deployment, use HTTPS, secure session cookies, CSRF protection appropriate to the session architecture, exact production CORS origins, secrets from environment variables, backups, rate limiting and server-side payment verification. Never deploy the sample admin credentials or local admin invitation code.


## Customer support messages

The storefront includes a working Contact Support form and the admin product editor includes an Active/Inactive product status selector. Product status is stored in the `products.active` column. The API returns inactive products to an authenticated administrator so they can be reactivated. Submissions are sent to `POST /api/support` and stored in the MySQL `support_messages` table. The backend creates/updates this table automatically through JPA; the supplied `database/schema.sql` also creates it explicitly. New requests start with status `NEW`.

To view submitted requests in MySQL:

```sql
USE navira;
SELECT id, name, email, subject, status, created_at FROM support_messages ORDER BY created_at DESC;
```
