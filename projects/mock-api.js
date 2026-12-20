const http = require('node:http');

const server = http.createServer((request, response) => {
  response.setHeader('Content-Type', 'application/json');
  const url = new URL(request.url, 'http://localhost');
  if (request.method !== 'GET' || url.pathname !== '/leave') {
    response.writeHead(404).end(JSON.stringify({ error: 'Not found' }));
    return;
  }
  const input = url.searchParams.get('days');
  const days = Number(input);
  if (!input || !Number.isInteger(days) || days < 1) {
    response.writeHead(400).end(JSON.stringify({ error: 'Invalid days' }));
  } else if (days > 3) {
    response.writeHead(400).end(JSON.stringify({ error: 'Insufficient balance' }));
  } else {
    response.writeHead(200).end(JSON.stringify({ accepted: true, remaining: 3 - days }));
  }
});
server.listen(8765, '127.0.0.1', () => console.log('Demo API listening on http://127.0.0.1:8765'));
