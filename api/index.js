const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from DeployMind demo app!');
});

module.exports = app;