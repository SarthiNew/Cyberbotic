/**
 * ============================================================
 *  Cyberbotic – Main Express Server
 *  CYBERBOTIC PRIVATE LIMITED
 * ============================================================
 */

require('dotenv').config();

const express    = require('express');
const helmet     = require('helmet');
const morgan     = require('morgan');
const compression = require('compression');
const path       = require('path');

const indexRouter    = require('./routes/index');
const apiRouter      = require('./routes/api');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Security & Performance Middleware ────────────────────────
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc:  ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        styleSrc:   ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://fonts.gstatic.com"],
        fontSrc:    ["'self'", "https://fonts.gstatic.com"],
        imgSrc:     ["'self'", "data:", "https:"],
        connectSrc: ["'self'"],
      },
    },
  })
);
app.use(compression());

// ── Logger ───────────────────────────────────────────────────
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// ── Template Engine ──────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ── Static Files ─────────────────────────────────────────────
app.use(
  express.static(path.join(__dirname, 'public'), {
    maxAge: process.env.NODE_ENV === 'production' ? '7d' : '0',
    etag: true,
  })
);

// ── Body Parsers ─────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ───────────────────────────────────────────────────
app.use('/', indexRouter);
app.use('/api', apiRouter);

// ── 404 Handler ──────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).render('404', { data: require('./config/siteData').siteData,
    title: '404 – Page Not Found | Cyberbotic',
    meta: {
      description: 'Page not found',
      url: process.env.SITE_URL,
    },
  });
});

// ── Global Error Handler ─────────────────────────────────────
app.use((err, req, res, _next) => {
  console.error('Error:', err.stack);
  res.status(err.status || 500).render('error', {
    title: 'Server Error | Cyberbotic',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong.',
    meta: { description: 'Server Error', url: process.env.SITE_URL },
  });
});

// ── Start ─────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('  ██████╗██╗   ██╗██████╗ ███████╗██████╗ ██████╗  ██████╗ ████████╗██╗ ██████╗');
  console.log(' ██╔════╝╚██╗ ██╔╝██╔══██╗██╔════╝██╔══██╗██╔══██╗██╔═══██╗╚══██╔══╝██║██╔════╝');
  console.log(' ██║      ╚████╔╝ ██████╔╝█████╗  ██████╔╝██████╔╝██║   ██║   ██║   ██║██║     ');
  console.log(' ██║       ╚██╔╝  ██╔══██╗██╔══╝  ██╔══██╗██╔══██╗██║   ██║   ██║   ██║██║     ');
  console.log(' ╚██████╗   ██║   ██████╔╝███████╗██║  ██║██████╔╝╚██████╔╝   ██║   ██║╚██████╗');
  console.log('  ╚═════╝   ╚═╝   ╚═════╝ ╚══════╝╚═╝  ╚═╝╚═════╝  ╚═════╝    ╚═╝   ╚═╝ ╚═════╝');
  console.log('');
  console.log(`  🤖 Cyberbotic Server running on http://localhost:${PORT}`);
  console.log(`  🌍 Environment : ${process.env.NODE_ENV}`);
  console.log(`  🛡️  AI-Powered  : ACTIVE`);
  console.log('');
});

module.exports = app;
