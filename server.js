// Cognifyz Full Stack Development Internship
// Level 1 - Task 1: HTML Structure and Basic Server Interaction
// Level 1 - Task 2: Inline Styles, Basic Interaction, and Server-Side Validation

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// ---- Task 1, Step 2: Set up Express server ----
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true })); // parse form submissions
app.use(express.static(path.join(__dirname, 'public')));

// ---- Task 2, Step 4: Temporary server-side storage ----
// (In-memory array. Resets when the server restarts — this is intentional
// for "temporary" storage as required by Task 2. Task 6 will replace this
// with a real MySQL database.)
const submissions = [];

// ---- Task 1, Step 1: Render HTML form (server-side rendered via EJS) ----
app.get('/', (req, res) => {
  res.render('index', { errors: {}, old: {} });
});

// ---- Task 1, Step 3 & Task 2, Step 3: Server-side endpoint + validation ----
app.post('/submit', (req, res) => {
  const { fullName, email, age, password, confirmPassword, newsletter } = req.body;
  const errors = {};

  // Server-side validation rules (never trust the client alone)
  if (!fullName || fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const ageNum = Number(age);
  if (!age || isNaN(ageNum) || ageNum < 16 || ageNum > 100) {
    errors.age = 'Age must be a number between 16 and 100.';
  }

  // Password strength check (min 8 chars, at least 1 letter and 1 number)
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
  if (!password || !passwordRegex.test(password)) {
    errors.password = 'Password must be 8+ characters with a letter and a number.';
  }

  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (Object.keys(errors).length > 0) {
    // Re-render the form with errors and previously entered values (except passwords)
    return res.render('index', {
      errors,
      old: { fullName, email, age, newsletter },
    });
  }

  // Validation passed -> store in temporary server-side storage
  const submission = {
    id: submissions.length + 1,
    fullName: fullName.trim(),
    email: email.trim(),
    age: ageNum,
    newsletter: newsletter === 'on',
    submittedAt: new Date().toLocaleString(),
  };
  submissions.push(submission);

  res.render('success', { submission });
});

// Bonus: view all temp-stored submissions (dynamic SSR from server-side data)
app.get('/submissions', (req, res) => {
  res.render('submissions', { submissions });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
