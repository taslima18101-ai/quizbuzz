const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const PORT = Number(process.env.PORT || 3000);
const page = path.join(__dirname, 'index.html');
const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');
  if (url.pathname === '/health') {
    res.writeHead(200, {'content-type':'application/json; charset=utf-8','cache-control':'no-store'});
    return res.end(JSON.stringify({status:'ok', app:'QuizBuzz'}));
  }
  if (url.pathname !== '/' && url.pathname !== '/index.html') {
    res.writeHead(404, {'content-type':'text/plain; charset=utf-8'});
    return res.end('Not found');
  }
  fs.readFile(page, (error, data) => {
    if (error) {
      res.writeHead(500, {'content-type':'text/plain; charset=utf-8'});
      return res.end('QuizBuzz could not load its home page.');
    }
    res.writeHead(200, {'content-type':'text/html; charset=utf-8','cache-control':'no-cache'});
    res.end(data);
  });
});
server.listen(PORT, '0.0.0.0', () => console.log('QuizBuzz listening on ' + PORT));
