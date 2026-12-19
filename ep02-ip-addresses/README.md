# Internet Basics #2: IP Addresses Explained

Internet Basics · Episode 2 · Level 1 (beginner)

- Video: https://www.youtube.com/watch?v=OJLkc-1vpD8
- Lesson page: https://academy.pijuh.com/courses/internet-basics/episode/2

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Commands used in the lesson:

```
node classify-ip.js
node classify-ip.js $(hostname -I)
node hello-localhost.js     (left running in a first terminal)
curl http://127.0.0.1:4000     (second terminal)
curl http://localhost:4000     (second terminal)
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node classify-ip.js
192.168.1.10   -> private
10.0.0.5       -> private
172.16.4.2     -> private
172.32.0.1     -> public
127.0.0.1      -> loopback
8.8.8.8        -> public
256.1.1.1      -> invalid
hello          -> invalid
(exit 0)
```

```
$ node classify-ip.js $(hostname -I)
192.0.2.2      -> public
(exit 0)
```


## Your turn

Extend classify-ip.js with two new labels: "link-local" for 169.254.x.x and "documentation" for 192.0.2.x. Then run it on your own addresses.

Hints:
- Add your checks before the final return "public"
- Take a third number: const [a, b, c] = ip
- A 169.254 address often means the device couldn't get an address from the router

The answer is shown in **Practice Lab #2** and its code appears in [practice-lab/lab02](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
