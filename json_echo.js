const http = require('http');

const port = Number(process.argv[2]) || 3000;

http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/json-echo') {
    let body = '';

    // збираємо chunks
    req.on('data', chunk => {
      body += chunk;
    });

    // коли все отримали
    req.on('end', () => {
      // якщо body порожній
      if (!body) {
        res.statusCode = 400;
        return res.end('Invalid JSON');
      }

      try {
        const parsed = JSON.parse(body);

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(parsed));
      } catch (err) {
        // якщо JSON невалідний
        res.statusCode = 400;
        res.end('Invalid JSON');
      }
    });

  } else {
    res.statusCode = 404;
    res.end();
  }
}).listen(port);