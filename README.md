# HMCTS Case Portal Configuration and Setup

This project uses Vite to manage the frontend environment. To ensure the application is portable and secure, all environment-specific configurations are managed through environment variables

## Prerequisites

Before starting, ensure the following are installed:
* Node.js: Version 18.0 or higher
* npm: Version 9.0 or higher
* Backend API: A running instance of the HMCTS Java Spring Boot backend

---

## Environment Configuration

The application requires specific environment variables to function correctly. These are managed using .env files

### 1. Setup Local Environment Variables
Copy the provided example file to create your local environment configuration:

```bash
cp .env.example .env
```

### 2. Required Variables
The following variables must be defined in your .env file:
* VITE_API_URL: The full URL to the backend API (e.g., http://localhost:8080/api)

### 3. Security Note
The .env file contains local infrastructure details and should never be committed to version control. It is included in .gitignore to prevent accidental exposure

---

## Installation and Development

### 1. Install Dependencies
Navigate to the project root and install the required packages:

```bash
npm install
```

### 2. Start Development Server
Run the application locally with hot-reloading:

```bash
npm run dev
```
The application will be accessible at http://localhost:5173
### 3. Execution of Tests
The project uses Vitest with JSDOM for browser simulation. To run the unit test suite:

```bash
npm test
```

---

## Production Build

To create a production-ready bundle, run the build script:

```bash
npm run build
```
Vite will statically inject the environment variables during this process, creating an optimized build in the dist/ directory

---

## Project Structure

* src/pages/: Modular TypeScript logic for specific HTML views
* src/api/: Centralized Axios client using VITE_API_URL configuration
* src/types/: TypeScript interfaces for Case Data Transfer Objects
* test/: Vitest suites for verifying UI logic and validation handling