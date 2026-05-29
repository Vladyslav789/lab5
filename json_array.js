const http = require('http');

const port = Number(process.argv[2]) || 3000;

http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/json-array') {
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

      const numbers = data.numbers;

      // перевірка масиву
      if (!Array.isArray(numbers)) {
        res.statusCode = 422;
        return res.end();
      }

      // перевірка чи всі числа
      const isValid = numbers.every(n => typeof n === 'number');

      if (!isValid) {
        res.statusCode = 422;
        return res.end();
      }

      const count = numbers.length;
      const sum = numbers.reduce((a, b) => a + b, 0);
      const average = count === 0 ? 0 : sum / count;

      const result = {
        count,
        sum,
        average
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