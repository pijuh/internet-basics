// A toy NAT table: how one public address is shared by every device at home (a model).
const PUBLIC_IP = "203.0.113.7"; // a documentation address standing in for your real public IP
const table = new Map();
let nextPort = 40000;

function outgoing(device, devicePort, server) {
  const publicPort = nextPort++;
  table.set(publicPort, { device, devicePort });
  console.log(`OUT ${device}:${devicePort} -> ${server}   becomes   ${PUBLIC_IP}:${publicPort} -> ${server}`);
  return publicPort;
}

function incoming(publicPort, server) {
  const entry = table.get(publicPort);
  if (!entry) return console.log(`IN  ${server} -> ${PUBLIC_IP}:${publicPort}   dropped: no table entry`);
  console.log(`IN  ${server} -> ${PUBLIC_IP}:${publicPort}   forwarded to ${entry.device}:${entry.devicePort}`);
}

const a = outgoing("192.168.1.100", 51515, "142.250.74.46:443");
const b = outgoing("192.168.1.101", 51515, "142.250.74.46:443");
incoming(a, "142.250.74.46:443");
incoming(b, "142.250.74.46:443");
incoming(45000, "198.51.100.9:443");
