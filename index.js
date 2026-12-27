 const express = require('express');
const app = express();
const port = 30000;


app.get('/', (req, res) => {
  res.send('API is running');
});

app.use(express.json());

const product= [
  { id: 1, name: 'TECON', price: 10.99, category: 'Electronics', color: 'Black', size: 'Medium' },
  { id: 2, name: 'SOLAR', price: 50.99, category: 'Electronics', color: 'Bule', size: 'Large' },
  { id: 3, name: 'LAPTOP', price: 5.99, category: 'Electronics', color: 'white', size: 'Small' },
  { id: 4, name: 'Printer', price: 29.99, category: 'Electronics', color: 'Red', size: 'Large' },
  { id: 5, name: `cap`, price: 10.45, category: `fashion`, color: `yellow`, size: `Medium`},
];



app.get('/api/products', (req, res) => {
  res.json(product);
});

app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productItem = product.find(p => p.id === id);
  if (productItem) {
    res.json(productItem);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.post('/api/products', (req, res) => {
  const { name, price, category, color, size } = req.body;
  const newProduct = {  
    id: product.length > 1 ? Math.max(...product.map(p => p.id)) + 1 : 1,
    name,
    price,
    category,
    color,
    size        
  };
  product.push(newProduct);
  res.status(202).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productItem = product.find(p => p.id ===  id);
  if (productItem) {
    const { name, price, category, color, size } = req.body;
    Object.assign(productItem, { name, price, category, color, size });
    res.json(productItem);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.delete('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = product.findIndex(p => p.id === id);
  if (index !== -1) {
    product.splice(index, 1);
    res.json({ message: 'Product deleted successfully' });
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});