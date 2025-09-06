
const express = require('express');
const http = require('http');
const NodeWebcam = require('node-webcam');
const path = require('path');

const app = express();
const server = http.createServer(app);

const webcam = NodeWebcam.create({
  width: 1280,
  height: 720,
  quality: 100,
  frames: 60,
  delay: 0,
  saveShots: false,
  output: "jpeg",
  device: false,
  callbackReturn: "buffer",
  verbose: false
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/video', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'multipart/x-mixed-replace; boundary=frame',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'Pragma': 'no-cache'
  });

  const capture = () => {
    webcam.capture('shot', (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      res.write('--frame\r\n');
      res.write('Content-Type: image/jpeg\r\n');
      res.write('Content-Length: ' + data.length + '\r\n');
      res.write('\r\n');
      res.write(data, 'binary');
      res.write('\r\n');
    });
  };

  const interval = setInterval(capture, 1000 / 30); // 30 FPS

  res.on('close', () => {
    clearInterval(interval);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
