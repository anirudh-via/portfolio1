import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/portfolio-recommendation', (req, res) => {
  res.json({
    recommendedTemplate: 'Modern tech with editorial minimalism',
    palette: ['Midnight navy', 'Warm sand', 'Electric sky'],
    tone: 'Premium, calm, technical, design-aware',
    sections: ['Hero', 'Featured Projects', 'About / Experience', 'Proof', 'Contact'],
  });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(process.env.PORT || 3001, () => {
  console.log('Server listening on port 3001');
});
