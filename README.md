# Login Page Full Stack

A Netflix-inspired full-stack login application built with React, Tailwind CSS, Node.js, Express, and Axios.

## Features

* Netflix-style login UI
* Responsive design using Tailwind CSS
* Email and password form handling
* Frontend validation for empty fields
* Backend authentication using Express
* API integration with Axios
* Mock user authentication (no database required)
* Error handling for invalid credentials
* Dashboard redirection after successful login

## Tech Stack

### Frontend

* React
* React Router DOM
* Tailwind CSS
* Axios

### Backend

* Node.js
* Express
* CORS

## Project Structure

```bash
loginpagefullstack/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── backend/
    ├── server.js
    └── package.json
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/loginpagefullstack.git
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
npm install
node server.js
```

## Mock Login Credentials

```text
Email: admin@gmail.com
Password: 123456
```

## API Endpoint

### Login

```http
POST /login
```

Request Body:

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

Success Response:

```json
{
  "success": true,
  "message": "Login Successful"
}
```

Error Response:

```json
{
  "success": false,
  "message": "Invalid Email or Password"
}
```

## Screens

* Login Page
* Dashboard Page

## Future Improvements

* JWT Authentication
* Database Integration
* Protected Routes
* Remember Me Functionality
* User Registration

## Author

Akash Noyal
