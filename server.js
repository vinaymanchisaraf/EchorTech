const express = require('express');
const cors = require('cors');
const transformRoutes = require('./routes/transform');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use('/api', transformRoutes);
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Transform API is running' });
});
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});