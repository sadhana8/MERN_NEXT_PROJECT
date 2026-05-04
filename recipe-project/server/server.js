// backend/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const axios = require('axios');
const { body, validationResult } = require('express-validator');

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;

const corsOptions = {
  origin: 'http://localhost:3000',
  methods: ['POST'],
};

app.use(cors(corsOptions));
app.use(express.json());

// Input validation middleware
const validateRecipeRequest = [
  body('ingredients').optional().isString(),
  body('dietaryRestrictions').optional().isString(),
  body('cuisine').optional().isString(),
];

app.post('/', validateRecipeRequest, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log("Validation errors:", errors.array());
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { ingredients, dietaryRestrictions, cuisine } = req.body;
    console.log("Received request:", { ingredients, dietaryRestrictions, cuisine });

    const prompt = `Generate a recipe based on the following:
Ingredients: ${ingredients || 'any'}
Dietary Restrictions: ${dietaryRestrictions || 'none'}
Cuisine: ${cuisine || 'any'}

Provide the recipe with a title, a list of ingredients with quantities, step-by-step instructions, and optional notes or serving suggestions.`;

    console.log("Sending prompt to OpenRouter.ai...");

    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'deepseek/deepseek-v3-base:free',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 500,
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const recipe = response.data.choices[0]?.message?.content;
    if (!recipe) {
      return res.status(500).json({ error: 'No recipe generated.' });
    }

    res.json({ recipe });

  } catch (error) {
    console.error('Error from OpenRouter:', error.response?.data || error.message);
    res.status(500).json({
      error: 'Failed to generate recipe. Check your OpenRouter API key or try again.',
    });
  }
});

app.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`);
});

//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