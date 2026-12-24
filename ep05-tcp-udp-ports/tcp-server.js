// A TCP server on port 4000: every connection is a two-way stream.
const net = require("node:net");

const server = net.createServer((socket) => {
  console.log(`connection from ${socket.remoteAddress}:${socket.remotePort}`);
  socket.on("data", (data) => {
    console.log(`received: ${data.toString().trim()}`);
    socket.write(`Order received: ${data.toString().trim()}\n`);
  });
  socket.on("end", () => console.log("client closed the connection"));
});

server.listen(4000, () => console.log("TCP server listening on port 4000"));
