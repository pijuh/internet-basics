# Demo certificate for localhost

`cert.pem` is the self-signed demo certificate used in the video (CN=localhost). Its private key was **not** kept, on purpose:
never publish or reuse a private key. To run `https-server.js` yourself, make your own pair in this folder:

    openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 365 -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost"

Then start `node https-server.js` from the folder above and use `curl --cacert certs/cert.pem https://localhost:3443/`.
