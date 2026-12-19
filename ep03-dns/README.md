# Internet Basics #3: DNS, How Names Become Addresses

Internet Basics · Episode 3 · Level 1 (beginner)

- Video: https://www.youtube.com/watch?v=ZvS9tAH6760
- Lesson page: https://academy.pijuh.com/courses/internet-basics/episode/3

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v24.11.0.

Commands used in the lesson:

```
node dns-ttl.js
node dns-ttl.js example.org
node dns-missing.js
nslookup example.com
nslookup -type=NS .
nslookup -type=NS com
nslookup -type=NS example.com
nslookup example.com elliott.ns.cloudflare.com
nslookup -type=MX example.com
nslookup exmaple-typo-check.com
nslookup no-such-name-xyz.invalid
nslookup example.com 8.8.8.8
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node dns-ttl.js
Name: example.com
  172.66.147.243  ttl=146
  104.20.23.154  ttl=146
```

```
$ node dns-ttl.js example.org
Name: example.org
  172.66.157.237  ttl=300
  104.20.26.136  ttl=300
```


## Your turn

Pick a site you use. Run nslookup on its name, then run node dns-ttl.js with the same name. Run the Node command twice, ten seconds apart, and compare the TTL values.

Hints:
- Use nslookup -type=MX on the same name to see its mail records; Compare your router with a public resolver: nslookup name 8.8.8.8; Expect the TTL to count down, not reset, between close runs

The answer is shown in **Practice Lab #3** and its code appears in [practice-lab/lab03](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
