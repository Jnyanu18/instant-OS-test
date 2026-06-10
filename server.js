const express = require('express');
const app = express();
app.use(express.json());

const urlDatabase = {}; // Stores shortCode -> originalUrl mapping

// F1: Shorten a long URL
app.post('/shorten', (req, res) => {
  const { longUrl } = req.body;
  if (!longUrl) {
    return res.status(400).json({ error: 'longUrl is required' });
  }
  
  // Generate a random 6-character short code
  const shortCode = Math.random().toString(36).substring(2, 8);
  urlDatabase[shortCode] = longUrl;
  
  res.json({
    shortCode,
    shortUrl: `http://localhost:3000/${shortCode}`
  });
});

// F2: Redirect short code to original long URL
app.get('/:code', (req, res) => {
  const { code } = req.params;
  const originalUrl = urlDatabase[code];
  
  if (!originalUrl) {
    return res.status(404).json({ error: 'Short URL not found' });
  }
  
  res.redirect(originalUrl);
});

// NOTE: F3 (GET /stats/:code) click tracking statistics is intentionally missing 
// from this file to demonstrate drift detection in IntentOS!

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`URL Shortener running on port ${PORT}`);
});
