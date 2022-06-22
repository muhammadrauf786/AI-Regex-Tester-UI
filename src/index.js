const express = require('express');
const { OpenAI } = require('openai');
const path = require('path');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Only initialize OpenAI if the key is present (allows tests to run without crashing)
let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

app.post('/api/generate-regex', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  if (!openai) {
    return res.status(500).json({ error: 'OpenAI API key not configured' });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: `You are an expert regex generator. Your job is to convert natural language instructions into JavaScript-compatible regular expressions.
You must return a JSON object with two fields:
1. "regex": The generated regular expression string without the slashes (e.g., "^[a-z]+$"). Do not include leading or trailing forward slashes unless they are part of the pattern itself. If flags are needed, add them in another field, or assume the user will handle them (we will default to 'g' globally). Let's just return the pattern.
2. "explanation": A concise plain-English explanation of how the regex works, broken down by its components. Also warn about ReDoS / Catastrophic Backtracking if applicable.`,
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      response_format: { type: 'json_object' },
    });

    const result = JSON.parse(completion.choices[0].message.content);
    res.json(result);
  } catch (error) {
    console.error('OpenAI API error:', error);
    res.status(500).json({ error: 'Failed to generate regex. Please check API key or try again.' });
  }
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`AI Regex Tester UI running at http://localhost:${port}`);
  });
}

module.exports = app; // For testing
