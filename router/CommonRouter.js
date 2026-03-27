import express from 'express';
import {
  chat,
  location,
  resume,
  logs,
  itinerary,
  support,
  fitness,
  learn,
  story,
  product,
  recipe,
  monuments,
} from '../controller/CommonController.js';

const commonRouter = express.Router();

// API Routes
commonRouter.post("/chat", chat);
commonRouter.post("/location", location);
commonRouter.post("/resume", resume);
commonRouter.post("/logs", logs);
commonRouter.post("/itinerary", itinerary);
commonRouter.post("/support", support);
commonRouter.post("/fitness", fitness);
commonRouter.post("/learn", learn);
commonRouter.post("/story", story);
commonRouter.post("/product", product);
commonRouter.post("/recipe", recipe);
commonRouter.post("/monuments", monuments);

export default commonRouter;
