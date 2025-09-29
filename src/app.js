const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory card collection
let cards = [];
let currentId = 1;

// GET /cards - list all cards
app.get('/cards', (req, res) => {
  res.json({
    success: true,
    data: cards
  });
});

// POST /cards - add a new card
app.post('/cards', (req, res) => {
  const { suit, value } = req.body;

  if (!suit || !value) {
    return res.status(400).json({
      success: false,
      message: 'Both suit and value are required.'
    });
  }

  const newCard = {
    id: currentId++,
    suit,
    value
  };

  cards.push(newCard);

  res.status(201).json({
    success: true,
    message: 'Card added successfully.',
    data: newCard
  });
});

// GET /cards/:id - retrieve a specific card by ID
app.get('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const card = cards.find(c => c.id === id);

  if (!card) {
    return res.status(404).json({
      success: false,
      message: 'Card not found.'
    });
  }

  res.json({
    success: true,
    data: card
  });
});

// DELETE /cards/:id - delete a card by ID
app.delete('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = cards.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Card not found.'
    });
  }

  const deletedCard = cards.splice(index, 1)[0];

  res.json({
    success: true,
    message: 'Card deleted successfully.',
    data: deletedCard
  });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Playing Card API server running at http://localhost:${PORT}`);
});
