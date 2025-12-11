const express = require('express');
const logger = require('morgan');
const router = require('./routes.js');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger('dev'));
app.use(express.json());

app.use('/', router);

app.listen(PORT, () => {
  console.log(`Express running → http://localhost:${PORT}`);
});
