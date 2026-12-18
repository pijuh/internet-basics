# Internet Basics #1: How the Internet Actually Works

Internet Basics · Episode 1 · Level 1 (beginner)

- Video: https://www.youtube.com/watch?v=tO64yJa5OEo
- Lesson page: https://academy.pijuh.com/courses/internet-basics/episode/1

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Commands used in the lesson:

```
node packets.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node packets.js
Sent 5 packets:
[
  { seq: 0, data: 'Hello Se' },
  { seq: 1, data: 'ekers, w' },
  { seq: 2, data: 'elcome t' },
  { seq: 3, data: 'o the in' },
  { seq: 4, data: 'ternet!' }
]
Arrival order: 2, 0, 4, 1, 3
Rebuilt: Hello Seekers, welcome to the internet!
(exit 0)
```


## Your turn

In packets.js, remove packet 1 from arrivalOrder to simulate a lost packet. Make the receiver print which packet numbers are missing before rebuilding. Bonus: "resend" the missing ones and rebuild the full message.

Hints:
- The sender knows the total: packets.length
- Loop from 0 up to the total and check each number
- array.includes(n) tells you if n is present

The answer is shown in **Practice Lab #1** and its code appears in [practice-lab/lab01](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
