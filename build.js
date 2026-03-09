const fs = require('fs');
const path = require('path');

console.log('Starting production build...');

const buildDir = path.join(__dirname, 'dist');

// Clean existing build directory
if (fs.existsSync(buildDir)) {
    console.log('Cleaning existing dist directory...');
    fs.rmSync(buildDir, { recursive: true, force: true });
}

// Create new build directory
fs.mkdirSync(buildDir, { recursive: true });

// Files and directories to copy
const itemsToCopy = [
    'server.js',
    'routes',
    'config',
    'public',
    'views',
    'package.json',
    'package-lock.json',
    '.env.example'
];

itemsToCopy.forEach(item => {
    const srcPath = path.join(__dirname, item);
    const destPath = path.join(buildDir, item);

    if (fs.existsSync(srcPath)) {
        console.log(`Copying ${item}...`);
        fs.cpSync(srcPath, destPath, { recursive: true });
    }
});

// Configure for Serverless / Hosting Environments
// Generate vercel.json in the dist folder
const vercelConfig = {
    "version": 2,
    "builds": [
        {
            "src": "server.js",
            "use": "@vercel/node"
        }
    ],
    "routes": [
        {
            "src": "/(.*)",
            "dest": "server.js"
        }
    ]
};
fs.writeFileSync(path.join(buildDir, 'vercel.json'), JSON.stringify(vercelConfig, null, 2));

// Generate netlify.toml config for Netlify
const netlifyConfig = `
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/server.js"
  status = 200
`;
// Note: For native Netlify Express support without functions, Netlify Edge or lambda is required, but providing standard redirect to let it attempt Node server start
fs.writeFileSync(path.join(buildDir, 'netlify.toml'), netlifyConfig.trim());

console.log('vercel.json and netlify.toml created for deployments.');
console.log('Build completed successfully!');
console.log('Your production-ready code is in the "dist" folder.');
console.log('To deploy, you can point your hosting service (VPS, cPanel, Vercel, Netlify) to this dist directory.');
