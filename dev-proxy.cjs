const { spawn } = require('child_process');
const http = require('http');
const https = require('https');

const PROXY_PORT = 80;
let vitePort = 443;
let viteReady = false;

console.log('Iniciando Vite (HTTPS) + proxy HTTP:80...\n');

const vite = spawn('npx', ['vite'], {
  cwd: __dirname,
  stdio: ['inherit', 'pipe', 'pipe'],
  shell: true,
});

vite.stdout.on('data', (data) => {
  const text = data.toString();
  process.stdout.write(text);
  if (!viteReady) {
    const clean = text.replace(/\x1b\[[0-9;]*m/g, '');
    const match = clean.match(/https:\/\/localhost:(\d+)/);
    if (match) {
      vitePort = parseInt(match[1], 10);
      viteReady = true;
      startProxy();
    }
  }
});

vite.stderr.on('data', (data) => process.stderr.write(data));
vite.on('close', (code) => process.exit(code || 0));

function startProxy() {
  const proxy = http.createServer((req, res) => {
    const options = {
      hostname: 'localhost',
      port: vitePort,
      path: req.url,
      method: req.method,
      headers: { ...req.headers, host: `localhost:${vitePort}` },
      rejectUnauthorized: false,
    };
    const proxyReq = https.request(options, (proxyRes) => {
      res.writeHead(proxyRes.statusCode, proxyRes.headers);
      proxyRes.pipe(res, { end: true });
    });
    proxyReq.on('error', () => {
      res.writeHead(502, { 'Content-Type': 'text/plain' });
      res.end('Vite no listo, recargue la pagina.');
    });
    req.pipe(proxyReq, { end: true });
  });

  proxy.on('upgrade', (req, socket, head) => {
    const options = {
      hostname: 'localhost',
      port: vitePort,
      path: req.url,
      method: 'GET',
      headers: { ...req.headers, host: `localhost:${vitePort}` },
      rejectUnauthorized: false,
    };
    const proxyReq = https.request(options);
    proxyReq.on('upgrade', (proxyRes, proxySocket, proxyHead) => {
      const headers = ['HTTP/1.1 101 Switching Protocols'];
      for (const [key, value] of Object.entries(proxyRes.headers)) {
        headers.push(`${key}: ${value}`);
      }
      headers.push('', '');
      socket.write(headers.join('\r\n'));
      if (proxyHead && proxyHead.length) socket.write(proxyHead);
      proxySocket.pipe(socket);
      socket.pipe(proxySocket);
    });
    proxyReq.on('error', () => socket.destroy());
    if (head && head.length) proxyReq.write(head);
    proxyReq.end();
  });

  proxy.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`  Puerto ${PROXY_PORT} en uso, reintentando en 2s...`);
      setTimeout(() => proxy.listen(PROXY_PORT, '0.0.0.0'), 2000);
      return;
    }
    throw err;
  });

  proxy.listen(PROXY_PORT, '0.0.0.0', () => {
    console.log(`\n  Proxy HTTP:80 -> HTTPS:${vitePort} activo`);
    console.log(`  http://localhost:${PROXY_PORT}/  (HTTP)`);
    console.log(`  https://localhost:${vitePort}/  (HTTPS)\n`);
  });
}
