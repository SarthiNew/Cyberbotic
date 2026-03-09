# 🤖 Cyberbotic – India's First AI-Powered Crypto Wallet

A modern, premium **Node.js + Express + EJS** website for **Cyberbotic Private Limited**.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env   # then edit as needed

# 3. Start development server
npm run dev

# 4. Open browser
# http://localhost:3000
```

---

## 📁 Project Structure

```
cyberbotic-node/
├── server.js              ← Express entry point
├── package.json
├── .env                   ← Environment config
├── config/
│   └── siteData.js        ← All content data (edit here)
├── routes/
│   ├── index.js           ← Page routes
│   └── api.js             ← REST API routes
├── views/
│   ├── index.ejs          ← Home page
│   ├── about.ejs
│   ├── security.ejs
│   ├── developers.ejs
│   ├── whitepaper.ejs
│   ├── privacy.ejs
│   ├── terms.ejs
│   ├── 404.ejs
│   ├── error.ejs
│   ├── partials/          ← Reusable components
│   │   ├── head.ejs
│   │   ├── navbar.ejs
│   │   ├── ticker.ejs
│   │   ├── footer.ejs
│   │   └── phone-mockup.ejs
│   └── sections/          ← Page section templates
│       ├── hero.ejs
│       └── main-sections.ejs
└── public/
    ├── css/               ← Modular CSS files
    │   ├── variables.css
    │   ├── base.css
    │   ├── navbar.css
    │   ├── ticker.css
    │   ├── hero.css
    │   ├── sections.css
    │   ├── footer.css
    │   ├── animations.css
    │   └── responsive.css
    └── js/                ← Modular JavaScript
        ├── particles.js
        ├── animations.js
        ├── navbar.js
        ├── ticker.js
        └── main.js
```

---

## 🌐 Pages

| Route            | Description            |
|-----------------|------------------------|
| `/`              | Home – Full landing page |
| `/about`         | About Cyberbotic       |
| `/security`      | Security features      |
| `/developers`    | Developer SDK & API    |
| `/whitepaper`    | Technical whitepaper   |
| `/privacy-policy`| Privacy Policy         |
| `/terms`         | Terms of Service       |

## 🔌 API Endpoints

| Method | Route           | Description              |
|--------|----------------|--------------------------|
| GET    | `/api/status`   | Server health check      |
| GET    | `/api/chains`   | Supported blockchains    |
| GET    | `/api/features` | Feature list             |
| GET    | `/api/ticker`   | Live crypto prices (mock)|
| POST   | `/api/contact`  | Contact form handler     |
| POST   | `/api/waitlist` | Waitlist signup          |

---

## ⚙️ Environment Variables

```env
PORT=3000
NODE_ENV=development
SITE_URL=http://localhost:3000
```

---

## 🛠️ Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js 4
- **Templating**: EJS
- **Security**: Helmet.js
- **Compression**: compression
- **Logging**: Morgan

---

© 2026 **Cyberbotic Private Limited** — 🇮🇳 Made in India
