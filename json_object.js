const http = require('http');

const port = Number(process.argv[2]) || 3000;

http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/json-object') {
    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', () => {
      if (!body) {
        res.statusCode = 422;
        return res.end();
      }

      let data;

      try {
        data = JSON.parse(body);
      } catch (e) {
        res.statusCode = 422;
        return res.end();
      }

      const { name, age } = data;

      // валідація
      if (!name || age === undefined || typeof age !== 'number') {
        res.statusCode = 422;
        return res.end();
      }

      const result = {
        greeting: `Hello ${name}`,
        isAdult: age >= 18
      };

      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(result));

    });

  } else {
    res.statusCode = 404;
    res.end();
  }
}).listen(port);