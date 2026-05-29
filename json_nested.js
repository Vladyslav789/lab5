const http = require('http');

const port = Number(process.argv[2]) || 3000;

http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/json-nested') {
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

      const user = data.user;

      // перевірка user
      if (!user || typeof user !== 'object') {
        res.statusCode = 422;
        return res.end();
      }

      const { name, roles } = user;

      // перевірка name
      if (typeof name !== 'string') {
        res.statusCode = 422;
        return res.end();
      }

      // перевірка roles
      if (!Array.isArray(roles)) {
        res.statusCode = 422;
        return res.end();
      }

      const result = {
        name,
        roleCount: roles.length,
        isAdmin: roles.includes('admin')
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