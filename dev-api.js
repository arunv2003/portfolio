const http = require("http");
require("dotenv").config({ path: ".env.local" });
const welcomeHandler = require("./api/voice/welcome");

const PORT = 3001;

const server = http.createServer((req, res) => {
  if (req.url.split("?")[0] !== "/api/voice/welcome") {
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "Not found" }));
    return;
  }

  let body = "";
  req.on("data", chunk => {
    body += chunk;
  });

  req.on("end", () => {
    req.body = body;
    const wrappedRes = {
      statusCode: 200,
      setHeader(key, value) {
        res.setHeader(key, value);
        return wrappedRes;
      },
      status(code) {
        res.statusCode = code;
        return wrappedRes;
      },
      send(data) {
        res.end(data);
        return wrappedRes;
      },
      json(obj) {
        if (!res.getHeader("Content-Type")) {
          res.setHeader("Content-Type", "application/json");
        }
        res.end(JSON.stringify(obj));
        return wrappedRes;
      }
    };

    welcomeHandler(req, wrappedRes);
  });
});

server.listen(PORT, () => {
  console.log(`Local voice API server running at http://localhost:${PORT}`);
});
