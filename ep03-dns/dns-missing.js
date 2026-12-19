// A name that does not exist. The resolver answers with NXDOMAIN, and Node reports ENOTFOUND.
const dns = require("node:dns/promises");

dns.resolve4("no-such-name-xyz.invalid").then(
  (records) => console.log(records),
  (err) => console.log(`Lookup failed: ${err.code}`),
);
