const { createServer } = require("node:http");
const { readFileSync } = require("node:fs");

const host = "localhost";
const port = 8080;

const server = createServer((req, res) => {
  const url = req.url;

  switch (url) {
    case "/about": {
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html");
      const aboutHTML = readFileSync("about.html", "utf8");
      res.end(aboutHTML);
      break;
    }
    case "/contact-me": {
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html");
      const contactHTML = readFileSync("contact-me.html", "utf8");
      res.end(contactHTML);
      break;
    }
    case "/":
    case "/home":
    case "/index": {
      res.statusCode = 200;
      res.setHeader("Content-Type", "text/html");
      const indexHTML = readFileSync("index.html", "utf8");
      res.end(indexHTML);
      break;
    }
    case "/404": {
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/html");
      const errorHTML = readFileSync("404.html", "utf8");
      res.end(errorHTML);
      break;
    }
    default: {
      res.writeHead(302, { Location: "/404" });
      res.end();
      break;
    }
  }
});

server.listen(port, host, () => {
  console.log(`Server running at http://${host}:${port}/`);
});
