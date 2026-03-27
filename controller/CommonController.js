import { CohereClient } from 'cohere-ai';

const cohere = new CohereClient({
  token: "UXVjUTpoQtSlv70czYpRgWLOSApfFB78iVt2NdB8",
});

const modelName = "command-a-03-2025";

// General Chatbot
export const chat = async (req, res) => {
  try {
    const { context, question } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: `${question}`,
      preamble: "You are a helpful AI agent. Answer based on the given context.",
      documents: [{ text: context }],
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Route Guide
export const location = async (req, res) => {
  try {
    const { location1, location2 } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: `Please provide me route details like fare, traveling details, and more helpful details for ${location1} to ${location2}. and remove astrics from response. and tilde from response. Format the explanation in HTML with headings, paragraphs, and bullet points for better readability.`,
      preamble: "You are a helpful AI agent. Provide detailed travel guidance.",
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Resume Analyzer
export const resume = async (req, res) => {
  try {
    const { resumeText } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: `Analyze this resume and provide strengths, weaknesses, missing skills, and suitable job roles. Format result with headings and bullet points in HTML.\n\n${resumeText}`,
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Log Analyzer
export const logs = async (req, res) => {
  try {
    const { logText } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: `You are an expert software engineer and SRE. Analyze the following application/server logs and provide:\n
      1. A high-level summary of system health.\n
      2. Key errors and warnings with timestamps.\n
      3. Likely root causes and impacted components.\n
      4. Prioritized troubleshooting steps and recommendations.\n
      Format the result using clear HTML sections, headings, and bullet lists.\n\n${logText}`,
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Travel Itinerary
export const itinerary = async (req, res) => {
  try {
    const { city, days } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: `Create a ${days}-day travel itinerary for ${city}, including attractions, daily schedules, and estimated budget. and remove astrics from response. and tilde from response. Format the explanation in HTML with headings, paragraphs, and bullet points for better readability.`,
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Customer Support
export const support = async (req, res) => {
  try {
    const { faq, question } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: question,
      preamble: "You are a customer support assistant. Answer based only on provided FAQ/context.",
      documents: [{ text: faq }],
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Health & Fitness Advisor
export const fitness = async (req, res) => {
  try {
    const { age, weight, goal } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: `Suggest a personalized diet and workout plan for a person aged ${age}, weighing ${weight}kg, whose goal is ${goal}.and remove astrics from response. and tilde from response. Format the explanation in HTML with headings, paragraphs, and bullet points for better readability..`,
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Learning Assistant
export const learn = async (req, res) => {
  try {
    const { topic } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: `Explain the topic: ${topic} and remove astrics from response. and tilde from response. Format the explanation in HTML with headings, paragraphs, and bullet points for better readability.`,
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Story & Poem Generator
export const story = async (req, res) => {
  try {
    const { theme, type } = req.body; // type = "story" or "poem"

    const response = await cohere.chat({
      model: modelName,
      message: `Write a creative ${type} on the theme '${theme}'. Format nicely in HTML.`,
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// E-commerce Product Assistant
export const product = async (req, res) => {
  try {
    const { productDetails } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: `Generate an attractive product description, features, and highlights for: ${productDetails}. Use HTML with headings, paragraphs, and lists.`,
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Recipe & Meal Planner
export const recipe = async (req, res) => {
  try {
    const { ingredients, preference, calories } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: `You are a nutritionist and chef. 
      Create a personalized weekly meal plan based on the following:
      - Ingredients available: ${ingredients}
      - Food preference: ${preference}
      - Daily calorie target: ${calories}

      Please include:
      1. 3 meal ideas per day (breakfast, lunch, dinner).
      2. Snack suggestions if possible.
      3. Recipe details with short instructions.
      4. Weekly plan (Day 1 to Day 7).
      5. Nutrition highlights.

      Format the response using HTML with headings, subheadings, bullet points, and tables where useful.
      remove astrics from response. and tilde from response.`,
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Tourist Guide API
export const monuments = async (req, res) => {
  try {
    const { city } = req.body;

    const response = await cohere.chat({
      model: modelName,
      message: `Provide a list of famous monuments and tourist places in ${city}. 
      For each place, include:
      - Name
      - Short description (2-3 lines)

      Format the response in HTML using:
      - <h2> for place names
      - <p> for description
      `,
      preamble: "You are a travel guide expert. Give detailed but concise information."
    });

    res.json({ answer: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
