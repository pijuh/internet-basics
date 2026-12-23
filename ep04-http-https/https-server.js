// The same menu over HTTPS. The certificate is a self-signed DEMO certificate for localhost only.
const https = require("node:https");
const fs = require("node:fs");

const options = {
  key: fs.readFileSync("certs/key.pem"),
  cert: fs.readFileSync("certs/cert.pem"),
};

https
  .createServer(options, (req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify([{ label: "Chai", amount: 350 }]));
  })
  .listen(3443, () => console.log("Listening on https://localhost:3443"));
