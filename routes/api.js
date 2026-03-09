/**
 * routes/api.js – REST API Endpoints
 */
const express = require('express');
const router  = express.Router();
const { siteData } = require('../config/siteData');

// GET /api/status
router.get('/status', (req, res) => {
  res.json({
    success: true,
    status:  'operational',
    app:     'Cyberbotic AI Wallet',
    version: '1.0.0',
    company: 'Cyberbotic Private Limited',
    uptime:  process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// GET /api/chains – supported blockchains
router.get('/chains', (req, res) => {
  res.json({
    success: true,
    count:   siteData.chains.length,
    chains:  siteData.chains,
  });
});

// GET /api/features
router.get('/features', (req, res) => {
  res.json({
    success:  true,
    count:    siteData.features.length,
    features: siteData.features,
  });
});

// GET /api/ticker – mock live prices
router.get('/ticker', (req, res) => {
  const tickers = siteData.ticker.map(t => ({
    ...t,
    price:  (t.basePrice * (1 + (Math.random() - 0.5) * 0.002)).toFixed(2),
    change: ((Math.random() - 0.3) * 6).toFixed(2),
  }));
  res.json({ success: true, tickers });
});

// POST /api/contact
router.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required.' });
  }
  // In production: send email / save to DB
  console.log(`📧 Contact from ${name} <${email}>: ${message}`);
  res.json({ success: true, message: 'Message received. We\'ll be in touch soon!' });
});

// POST /api/waitlist
router.post('/waitlist', (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ success: false, error: 'Valid email required.' });
  }
  console.log(`📬 Waitlist signup: ${email}`);
  res.json({ success: true, message: 'You\'ve been added to the Cyberbotic waitlist!' });
});

module.exports = router;
