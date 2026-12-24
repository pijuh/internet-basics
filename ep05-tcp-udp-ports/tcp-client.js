const net = require("node:net");

const socket = net.connect(4000, "127.0.0.1", () => {
  console.log(`connected: local port ${socket.localPort} -> server port ${socket.remotePort}`);
  socket.write("1 Chai\n");
});
socket.on("data", (data) => {
  console.log("server says:", data.toString().trim());
  socket.end();
});
socket.on("close", () => console.log("connection closed"));
