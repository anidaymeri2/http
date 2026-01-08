const http = require('http');
const url = require('url');

const loginPage = `
<html>
<head>
  <title>Login</title>
</head>
<body>
  <h2>Login Page</h2>
  <form method="POST" action="/login">
    <input type="text" name="username" placeholder="Username"><br><br>
    <input type="password" name="password" placeholder="Password"><br><br>
    <button type="submit">Login</button>
  </form>
</body>
</html>
`;


const server = http.createServer((req, res) => {

  if (req.method === 'GET' && req.url === '/login.html') {
    res.end(loginPage);
  }

  
  else if (req.method === 'POST' && req.url === '/login') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      res.end("Success");
    });
  }
});

server.listen(3000, () => {
  console.log("Server is listening on port 3000");
});

