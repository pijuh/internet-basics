// hello-localhost.js — a tiny server that only this computer can reach
const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello from 127.0.0.1\n");
});

server.listen(4000, "127.0.0.1", () => {
  console.log("Listening on http://127.0.0.1:4000");
});
