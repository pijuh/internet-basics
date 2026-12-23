# Internet Basics #4: HTTP and HTTPS

Internet Basics · Episode 4 · Level 1 (beginner)

- Video: https://www.youtube.com/watch?v=nsykK6J33Qk
- Lesson page: https://academy.pijuh.com/courses/internet-basics/episode/4

## How to run

You need Node.js 22 or newer. Open a terminal in this folder.

Recorded with Node.js v22.23.5.

Commands used in the lesson:

```
node raw-request.js
```

## Expected output

Real output from the lesson (full log in [verify.log](verify.log)):

```
$ node raw-request.js
HTTP/1.1 200 OK
Content-Type: application/json
Date: Wed, 02 Dec 2026 21:01:19 GMT
Connection: close
Transfer-Encoding: chunked

40
[{"label":"Chai","amount":350},{"label":"Mandazi","amount":120}]
0


[connection closed]
```


## Your turn

Add a GET /hours route to server.js that returns {"open":"07:00","close":"21:00"} with status 200 and Content-Type application/json. Check it with curl -i.

Hints:
- Copy the /menu branch and change the path and body; curl -i shows the status line and headers; Expected: HTTP/1.1 200 OK and Content-Type: application/json

The answer is shown in **Practice Lab #4** and its code appears in [practice-lab/lab04](../../practice-lab/) when that lab airs.

---
Pijuh Academy · Gasine The First · Keep seeking.
