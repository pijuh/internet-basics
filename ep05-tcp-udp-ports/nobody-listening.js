// Port 4999 has no server. TCP finds out straight away. UDP just sends.
const net = require("node:net");
const dgram = require("node:dgram");

net.connect(4999, "127.0.0.1")
  .on("connect", () => console.log("TCP: connected?!"))
  .on("error", (err) => console.log(`TCP: ${err.code} (${err.message})`));

const udp = dgram.createSocket("udp4");
udp.send("hello?", 4999, "127.0.0.1", (err) => {
  console.log(err ? `UDP: ${err.message}` : "UDP: sent, and nobody can tell us it was lost");
  setTimeout(() => udp.close(), 100);
});
