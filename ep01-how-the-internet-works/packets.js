// packets.js — split a message into numbered packets, then rebuild it
const message = "Hello Seekers, welcome to the internet!";
const size = 8; // characters per packet

// 1. Split the message into small, numbered pieces
const packets = [];
for (let i = 0; i < message.length; i += size) {
  packets.push({ seq: packets.length, data: message.slice(i, i + size) });
}
console.log("Sent", packets.length, "packets:");
console.log(packets);

// 2. Packets can take different routes and arrive out of order
const arrivalOrder = [2, 0, 4, 1, 3];
const arrived = arrivalOrder.map((n) => packets[n]);
console.log("Arrival order:", arrived.map((p) => p.seq).join(", "));

// 3. The receiver sorts by number and joins the pieces
const rebuilt = arrived
  .sort((a, b) => a.seq - b.seq)
  .map((p) => p.data)
  .join("");
console.log("Rebuilt:", rebuilt);
