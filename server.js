const express = require('express');
const app = express();
app.use(express.json());

let items = []; // in-memory store
let id = 1;

app.get('/items', (req, res) => res.json(items));
app.get('/items/:id', (req, res) => {
  const found = items.find(it => it.id === Number(req.params.id));
  if (!found) return res.status(404).json({ error: 'not found' });
  res.json(found);
});
app.post('/items', (req, res) => {
  const item = { id: id++, ...req.body };
  items.push(item);
  res.status(201).json(item);
});
app.put('/items/:id', (req, res) => {
  const idx = items.findIndex(it => it.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  items[idx] = { ...items[idx], ...req.body };
  res.json(items[idx]);
});
app.delete('/items/:id', (req, res) => {
  const idx = items.findIndex(it => it.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'not found' });
  const removed = items.splice(idx,1)[0];
  res.json(removed);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`listening ${PORT}`));