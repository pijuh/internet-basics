# Internet Basics #6: Wi-Fi, Routers and Home Networks

Internet Basics · Episode 6 · Level 1 (beginner)

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/internet-basics/episode/6

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
node dhcp.js
node nat.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node dhcp.js
Wanjiku's phone  -> 192.168.1.100  gateway 192.168.1.1  lease 24 h
Laptop           -> 192.168.1.101  gateway 192.168.1.1  lease 24 h
Smart TV         -> 192.168.1.102  gateway 192.168.1.1  lease 24 h
Wanjiku's phone  -> 192.168.1.100  gateway 192.168.1.1  lease 24 h
```

```
$ node nat.js
OUT 192.168.1.100:51515 -> 142.250.74.46:443   becomes   203.0.113.7:40000 -> 142.250.74.46:443
OUT 192.168.1.101:51515 -> 142.250.74.46:443   becomes   203.0.113.7:40001 -> 142.250.74.46:443
IN  142.250.74.46:443 -> 203.0.113.7:40000   forwarded to 192.168.1.100:51515
IN  142.250.74.46:443 -> 203.0.113.7:40001   forwarded to 192.168.1.101:51515
IN  198.51.100.9:443 -> 203.0.113.7:45000   dropped: no table entry
```


## Your turn

Open challenge.js. Write isPrivate(ip): true for 10.x.x.x, 172.16–31.x.x and 192.168.x.x, false otherwise. Print each address in the list with private or public.

Hints:
- ip.split(".").map(Number); 172 is private only when the second number is 16 to 31; Expected: 3 private, 3 public (172.32.0.1 is public)

The answer is shown in a coming Practice Lab; its code appears in [practice-lab](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
