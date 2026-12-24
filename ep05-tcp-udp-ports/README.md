# Internet Basics #5: TCP, UDP and Ports

Internet Basics · Episode 5 · Level 1 (beginner)

- Video: Coming soon (link added when the video is published)
- Lesson page: https://academy.pijuh.com/courses/internet-basics/episode/5

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
node tcp-client.js
node udp-client.js
node port-in-use.js
node nobody-listening.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node tcp-client.js
connected: local port 56656 -> server port 4000
server says: Order received: 1 Chai
connection closed
```

```
$ node udp-client.js
sent, no reply expected
```


## Your turn

Write a UDP client that sends three datagrams to port 4001: table 1 is ready, table 2 is ready, table 3 is ready. Run it with the server on, then with the server off, and compare.

Hints:
- dgram.createSocket("udp4") and socket.send(message, 4001, "127.0.0.1", callback); Close the socket after the third send; Server off: does the client notice?

The answer is shown in **Practice Lab #5** and its code appears in [practice-lab/lab05](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
