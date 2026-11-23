#!/bin/bash
# IEEE Student Branch JISCE - Local Web Server Launcher (Zero PHP / Pure HTML)
# Double-click this file or run './start_server.sh' in terminal.

cd "$(dirname "$0")"

PORT=3000

echo "=========================================================="
echo "⚡ Starting IEEE Student Branch JISCE Local Web Server..."
echo "⚡ Branch Code: STB 98451 • JIS College of Engineering"
echo "⚡ Mode: Pure HTML / CSS / JavaScript (Zero PHP required)"
echo "⚡ Access URL: http://localhost:$PORT"
echo "=========================================================="

# Try Python 3 built-in server (pre-installed on macOS)
if command -v python3 >/dev/null 2>&1; then
  echo "Launching with Python 3 at http://localhost:$PORT..."
  open "http://localhost:$PORT/IEEE_JISCE_HTML/index.html" 2>/dev/null || open "http://localhost:$PORT" 2>/dev/null &
  python3 -m http.server $PORT
# Fallback to Python 2
elif command -v python >/dev/null 2>&1; then
  echo "Launching with Python 2 at http://localhost:$PORT..."
  open "http://localhost:$PORT/IEEE_JISCE_HTML/index.html" 2>/dev/null || open "http://localhost:$PORT" 2>/dev/null &
  python -m SimpleHTTPServer $PORT
# Fallback to Node.js
elif command -v node >/dev/null 2>&1; then
  echo "Launching with Node.js at http://localhost:$PORT..."
  open "http://localhost:$PORT/IEEE_JISCE_HTML/index.html" 2>/dev/null || open "http://localhost:$PORT" 2>/dev/null &
  node -e "
    const http = require('http');
    const fs = require('fs');
    const path = require('path');
    const server = http.createServer((req, res) => {
      let p = path.join(__dirname, req.url === '/' ? '/IEEE_JISCE_HTML/index.html' : req.url);
      if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
      fs.readFile(p, (err, data) => {
        if (err) { res.writeHead(404); res.end('Not found'); return; }
        const ext = path.extname(p).toLowerCase();
        const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml' };
        res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.listen($PORT, () => console.log('Listening on http://localhost:$PORT'));
  "
else
  echo "No local server runtime detected. Simply double-click 'IEEE_JISCE_HTML/index.html' in Finder!"
  open "IEEE_JISCE_HTML/index.html"
fi
