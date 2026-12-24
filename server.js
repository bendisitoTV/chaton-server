const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const time = new Date().toISOString();
  console.log(`\n[${time}] ${req.method} ${req.url}`);
  console.log("Headers:", JSON.stringify(req.headers));

  let body = "";
  req.on("data", (chunk) => {
    body += chunk.toString();
  });

  req.on("end", () => {
    if (body) {
      console.log("Body:", body);
    }

    // Respuesta base para pruebas de arranque/reconexión
    if (req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ ok: true, service: "chaton-mock" }));
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        status: "ok",
        resultCode: "1000",
        message: "mock response"
      })
    );
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`ChatON mock server listening on port ${PORT}`);
});
