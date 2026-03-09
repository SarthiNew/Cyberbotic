/**
 * routes/index.js – Page Routes
 */
const express = require('express');
const router  = express.Router();
const { siteData } = require('../config/siteData');

// Home Page
router.get('/', (req, res) => {
  res.render('index', {
    title: 'Cyberbotic – India\'s First AI-Powered Crypto Wallet',
    meta: {
      description: 'Cyberbotic is India\'s first AI-based cryptocurrency wallet with 99.99% hack-resistant architecture, multi-chain support, Web3, NFT and DeFi access.',
      keywords:    'AI Crypto Wallet, Secure Crypto Wallet, India Crypto Wallet, Web3 Wallet, Multi Chain Wallet, AI Blockchain Security',
      url:         process.env.SITE_URL || 'http://localhost:3000',
      image:       '/images/og-cover.png',
    },
    data: siteData,
  });
});

// Security Page
router.get('/security', (req, res) => {
  res.render('security', {
    title: 'Security – Military Grade AI Protection | Cyberbotic',
    meta: {
      description: 'Cyberbotic uses cutting-edge AI algorithms with advanced encryption to protect digital assets.',
      keywords:    'AI crypto security, wallet security, blockchain protection',
      url:         `${process.env.SITE_URL}/security`,
      image:       '/images/og-cover.png',
    },
    data: siteData,
  });
});

// About Page
router.get('/about', (req, res) => {
  res.render('about', {
    title: 'About Cyberbotic Private Limited | AI Crypto Wallet',
    meta: {
      description: 'Learn about Cyberbotic Private Limited – the company building India\'s first AI-powered cryptocurrency wallet.',
      keywords:    'about cyberbotic, india blockchain company, AI wallet company',
      url:         `${process.env.SITE_URL}/about`,
      image:       '/images/og-cover.png',
    },
    data: siteData,
  });
});

// Developers Page
router.get('/developers', (req, res) => {
  res.render('developers', {
    title: 'Developers – Build on Cyberbotic | Web3 SDK',
    meta: {
      description: 'Integrate Cyberbotic AI Wallet into your dApp with our developer SDK and APIs.',
      keywords:    'cyberbotic SDK, web3 developers, crypto wallet API',
      url:         `${process.env.SITE_URL}/developers`,
      image:       '/images/og-cover.png',
    },
    data: siteData,
  });
});

// Whitepaper Page
router.get('/whitepaper', (req, res) => {
  res.render('whitepaper', {
    title: 'Whitepaper – Cyberbotic AI Crypto Wallet',
    meta: {
      description: 'Read the Cyberbotic technical whitepaper covering AI security models, blockchain integration and tokenomics.',
      keywords:    'cyberbotic whitepaper, AI wallet whitepaper, blockchain security paper',
      url:         `${process.env.SITE_URL}/whitepaper`,
      image:       '/images/og-cover.png',
    },
    data: siteData,
  });
});

// Privacy Policy
router.get('/privacy-policy', (req, res) => {
  res.render('privacy', {
    title: 'Privacy Policy | Cyberbotic Private Limited',
    meta: {
      description: 'Privacy Policy for Cyberbotic Wallet – how we handle your data.',
      keywords:    'cyberbotic privacy policy',
      url:         `${process.env.SITE_URL}/privacy-policy`,
      image:       '/images/og-cover.png',
    },
    data: siteData,
  });
});

// Terms of Service
router.get('/terms', (req, res) => {
  res.render('terms', {
    title: 'Terms of Service | Cyberbotic Private Limited',
    meta: {
      description: 'Terms of Service for Cyberbotic Wallet.',
      keywords:    'cyberbotic terms of service',
      url:         `${process.env.SITE_URL}/terms`,
      image:       '/images/og-cover.png',
    },
    data: siteData,
  });
});

module.exports = router;
