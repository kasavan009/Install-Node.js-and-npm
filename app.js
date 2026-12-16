// Small web server using only Node's built-in http module
const http = require("http");
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    return res.end("Node.js server is running!");
  }

  if (url.pathname === "/greet") {
    const name = (url.searchParams.get("name") || "").trim();
    // input check with a clear message
    if (!name) {
      res.writeHead(400, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ error: "Please provide a name, e.g. /greet?name=Arun" }));
    }
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ message: `Hello, ${name}!` }));
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "Page not found" }));
});

server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
