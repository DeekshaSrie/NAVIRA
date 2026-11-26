NAVIRA - MERGED PROJECT PACKAGE

Contents:
- web/navira-web: React JavaScript (JSX) storefront frontend from the Navira React JavaScript design package.
- backend/novacart-api: Spring Boot backend from the fuller NAVIRA_Fresh_Complete_Project archive.
- database/schema.sql: database schema from the fuller project archive.
- mobile/novacart-mobile: existing React Native mobile project.

IMPORTANT DATABASE SAFETY:
- Do NOT drop your existing database or tables just to apply the frontend redesign.
- Back up your current database before running any SQL scripts.
- Inspect application.properties and set your local MySQL username/password.
- schema.sql is supplied for reference / fresh setup only; do not blindly execute it against an existing database.

FRONTEND:
- Open web/navira-web in VS Code.
- Run: npm install
- Run: npm run dev
- Check .env.example and set VITE_API_BASE_URL to the backend API base URL if required.

BACKEND:
- Open backend/novacart-api as a Maven/Spring Boot project.
- Configure the datasource in src/main/resources/application.properties.
- Run with your IDE or ./mvnw spring-boot:run (Windows: mvnw.cmd spring-boot:run).

NOTE:
This package combines the React JavaScript UI package with the fuller backend/database/mobile project archive. Verify API endpoint and payload compatibility locally before treating every frontend workflow as fully connected. No database migration or reset is performed by this ZIP.
