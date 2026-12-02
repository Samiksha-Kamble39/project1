const express = require('express');
const app = express();
const PORT =  process.env.PORT || 3000;

app.get('/', (req, res) => res.send('hello'));

app.listen(PORT, '0.0.0.0', () => {
  console.log(`listening on 127.0.0.1:${PORT}`);
});
