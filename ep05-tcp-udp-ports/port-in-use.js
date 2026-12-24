// Mistake: a second server on a port that is already taken.
const net = require("node:net");

net.createServer().listen(4000)
  .on("listening", () => console.log("listening on 4000"))
  .on("error", (err) => console.log(`${err.code}: ${err.message}`));
