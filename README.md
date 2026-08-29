# Cognifyz Full Stack Development Internship — Level 1 (Beginner)

Submission for **Task 1: HTML Structure and Basic Server Interaction** and
**Task 2: Inline Styles, Basic Interaction, and Server-Side Validation**
from the Cognifyz Technologies Full Stack Development internship.

## Description
A user registration app built with Node.js and Express, using EJS for
server-side rendering. The form collects Full Name, Email, Age, Password,
and Confirm Password. Input is validated on both the client (inline
JavaScript) and the server (Express route), and valid submissions are
stored in temporary server-side storage (an in-memory array). A checkbox
demonstrates basic client-side interaction, and a `/submissions` route
displays all stored entries, dynamically rendered via EJS.

## Tech Stack
Node.js · Express · EJS · HTML · Inline CSS · Inline JavaScript

## Task 1: HTML Structure and Basic Server Interaction
- HTML form for user input
- Node.js server set up with Express
- Server-side endpoint (`POST /submit`) to handle form submissions
- Server-side rendering (EJS) to dynamically generate HTML

## Task 2: Inline Styles, Basic Interaction, and Server-Side Validation
- Extended form with more fields and a basic interactive element (checkbox)
- Inline JavaScript for client-side form validation
- Server-side validation for submitted form data
- Validated data stored in temporary server-side storage (in-memory array)

## Project Structure
```
├── server.js
├── package.json
└── views/
    ├── index.ejs        # Registration form
    ├── success.ejs      # Confirmation page
    └── submissions.ejs  # List of stored submissions
```

## How to Run
```bash
npm install
npm start
```
Then open `http://localhost:3000`.

## Routes
| Route | Method | Description |
|---|---|---|
| `/` | GET | Registration form |
| `/submit` | POST | Validates and stores submission |
| `/submissions` | GET | View all stored submissions |

---
Internship by [Cognifyz Technologies](https://www.cognifyz.com) · #cognifyz #cognifyzTech #cognifyzTechnologies
