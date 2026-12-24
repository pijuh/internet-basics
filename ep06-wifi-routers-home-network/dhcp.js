// A toy home router handing out addresses with DHCP (a model, not a real DHCP server).
const pool = { next: 100, last: 199, prefix: "192.168.1." };
const leases = new Map();

function dhcpRequest(device) {
  if (leases.has(device)) return leases.get(device);       // same device, same address
  if (pool.next > pool.last) throw new Error("No free addresses left");
  const lease = { ip: pool.prefix + pool.next++, gateway: "192.168.1.1", dns: "192.168.1.1", hours: 24 };
  leases.set(device, lease);
  return lease;
}

for (const device of ["Wanjiku's phone", "Laptop", "Smart TV", "Wanjiku's phone"]) {
  const l = dhcpRequest(device);
  console.log(`${device.padEnd(16)} -> ${l.ip}  gateway ${l.gateway}  lease ${l.hours} h`);
}
