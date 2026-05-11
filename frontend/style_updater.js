const fs = require('fs');
const path = require('path');

const cssFiles = [
  'AdminCars/AdminCars.css',
  'AdminBookings/AdminBookings.css',
  'AdminUsers/AdminUsers.css',
  'AdminReviews/AdminReviews.css',
  '../Owner/OwnerCars.css',
  '../Owner/OwnerBookings.css',
  '../Owner/OwnerReviews.css'
];

const basePath = path.join(__dirname, 'src', 'pages', 'Admin');

cssFiles.forEach(file => {
  const fullPath = path.resolve(basePath, file);
  if (fs.existsSync(fullPath)) {
    let content = fs.readFileSync(fullPath, 'utf8');

    // Typography
    content = content.replace(/font-size: 1\.875rem;/g, "font-family: 'Space Grotesk', sans-serif;\n  font-size: 2rem;\n  letter-spacing: -0.5px;");
    
    // Backgrounds & Containers
    content = content.replace(/border-radius: 1rem;/g, 'border-radius: 16px;');
    content = content.replace(/background: white;/g, 'background: white;'); // Normalize
    content = content.replace(/border: 1px solid #f1f5f9;/g, 'border: 1px solid #eaeaea;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);');
    content = content.replace(/border: 1px solid #e2e8f0;/g, 'border: 1px solid #eaeaea;');
    
    // Colors
    content = content.replace(/color: #1e293b;/g, 'color: #232826;');
    content = content.replace(/color: #64748b;/g, 'color: #717171;');
    content = content.replace(/color: #94a3b8;/g, 'color: #b0b5b2;');
    content = content.replace(/background-color: #38bdf8;/g, 'background-color: #1a1c1b;');
    content = content.replace(/background-color: #3b82f6;/g, 'background-color: #1a1c1b;');
    content = content.replace(/background: #f8fafc;/g, 'background: #FDFDFB;');
    content = content.replace(/border-bottom: 1px solid #f1f5f9;/g, 'border-bottom: 1px solid #eaeaea;');

    // Enhancements to table headers
    content = content.replace(/font-size: 0\.75rem;\n  text-transform: uppercase;\n  color: #717171;/g, "font-family: 'Space Grotesk', sans-serif;\n  font-size: 0.8rem;\n  text-transform: uppercase;\n  color: #232826;");
    // Some headers use different spacing
    
    // Buttons
    content = content.replace(/border-radius: 0\.5rem;/g, 'border-radius: 8px;');
    content = content.replace(/border-radius: 0\.375rem;/g, 'border-radius: 8px;');
    content = content.replace(/border-radius: 0\.75rem;/g, 'border-radius: 12px;');

    
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log('Updated:', file);
  } else {
    console.log('Not found:', file);
  }
});
