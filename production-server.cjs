const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const HTTP_PORT = 80;
const HTTPS_PORT = 443;
const DIST_DIR = path.join(__dirname, 'dist');
const CERT_DIR = path.join(__dirname, 'cert');

const certPath = path.join(CERT_DIR, 'server.crt');
const keyPath = path.join(CERT_DIR, 'server.key');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain',
  '.pdf': 'application/pdf',
};

const requestHandler = (req, res) => {
  let filePath = path.join(DIST_DIR, req.url === '/' ? 'index.html' : req.url);
  const ext = path.extname(filePath).toLowerCase();

  if (!fs.existsSync(filePath)) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500);
      return res.end('Internal Server Error');
    }
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
};

// HTTP server (port 80)
http.createServer(requestHandler).listen(HTTP_PORT, '0.0.0.0', () => {
  console.log(`  HTTP:    http://localhost:${HTTP_PORT}/`);
  console.log(`  HTTP:    http://192.168.0.20:${HTTP_PORT}/`);
  console.log(`  HTTP:    http://200.119.113.177:${HTTP_PORT}/`);
});

// HTTPS server (port 443) - only if certificates exist
if (fs.existsSync(certPath) && fs.existsSync(keyPath)) {
  const httpsOptions = {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath),
  };
  https.createServer(httpsOptions, requestHandler).listen(HTTPS_PORT, '0.0.0.0', () => {
    console.log(`  HTTPS:   https://localhost:${HTTPS_PORT}/`);
    console.log(`  HTTPS:   https://192.168.0.20:${HTTPS_PORT}/`);
    console.log(`  HTTPS:   https://200.119.113.177:${HTTPS_PORT}/`);
  });
} else {
  console.log('  HTTPS:   Sin certificados - solo HTTP activo');
  console.log(`  Para HTTPS, generar certificados en: ${CERT_DIR}/`);
}

console.log(`\n  Presione Ctrl+C para detener\n`);
