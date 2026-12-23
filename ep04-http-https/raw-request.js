// HTTP/1.1 is plain text. Open a TCP connection, write the request by hand, and print what comes back.
const net = require("node:net");

const socket = net.connect(3000, "localhost", () => {
  socket.write("GET /menu HTTP/1.1\r\nHost: localhost\r\nConnection: close\r\n\r\n");
});
socket.on("data", (chunk) => process.stdout.write(chunk.toString()));
socket.on("end", () => console.log("\n[connection closed]"));
