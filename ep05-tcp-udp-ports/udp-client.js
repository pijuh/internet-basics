const dgram = require("node:dgram");

const socket = dgram.createSocket("udp4");
socket.send("table 4 is ready", 4001, "127.0.0.1", (err) => {
  console.log(err ? `error: ${err.message}` : "sent, no reply expected");
  socket.close();
});
