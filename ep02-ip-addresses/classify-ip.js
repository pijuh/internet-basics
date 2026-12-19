// classify-ip.js — is an IPv4 address invalid, loopback, private or public?

function parseIPv4(text) {
  const parts = text.split(".");
  if (parts.length !== 4) return null;
  const nums = [];
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null; // one to three digits only
    const n = Number(part);
    if (n > 255) return null; // each part fits in 8 bits
    nums.push(n);
  }
  return nums;
}

function classify(text) {
  const ip = parseIPv4(text);
  if (!ip) return "invalid";
  const [a, b] = ip;
  if (a === 127) return "loopback";
  if (a === 10) return "private";
  if (a === 172 && b >= 16 && b <= 31) return "private";
  if (a === 192 && b === 168) return "private";
  return "public";
}

const samples = [
  "192.168.1.10", "10.0.0.5", "172.16.4.2", "172.32.0.1",
  "127.0.0.1", "8.8.8.8", "256.1.1.1", "hello",
];
const inputs = process.argv.length > 2 ? process.argv.slice(2) : samples;
for (const text of inputs) {
  console.log(text.padEnd(14), "->", classify(text));
}
