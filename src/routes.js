const Router = require('express');
const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Hello Express' });
});

router.get('/api/posts', (req, res) => {
  res.json([]);
});

module.exports =  router;