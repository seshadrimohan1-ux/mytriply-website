import express from 'express';
import bodyParser from 'body-parser';
import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(bodyParser.json());

const client = new OpenAI({
  apiKey: process.env."OPENAI_API_KEY"
  // to change later
});

// Example endpoint — you will add more later
app.post('/api/generate-itinerary', async (req, res) => {
  const tripState = req.body;

  const prompt = `
Generate a simple mock itinerary for:
Destination: ${tripState.destination}
Budget: ${tripState.budgetRange}
Vibe: ${tripState.vibe.join(', ')}

Return a short summary.
`;

  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }]
  });

  res.json({ itinerary: completion.choices[0].message.content });
});

app.listen(3001, () => {
  console.log('Server running on http://localhost:3001');
});
