const express = require('express');
const { EMAIL_SYMBOL, PASSWORD_MIN_LENGTH } = require('./patch');

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!verifyEmail(email) || !verifylength(password)) {
        return res.status(400).json({ message: 'Invalid email or password' });
    }
    res.status(200).json({ message: 'Login successful' });
});

function verifyEmail(email) {
  return email.includes(EMAIL_SYMBOL);
}

function verifylength(password) {
  return password.length >= PASSWORD_MIN_LENGTH;
}

module.exports = { verifyEmail, verifylength, app };
