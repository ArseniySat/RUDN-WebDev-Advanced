import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";

export const cardsRouter = Router();

cardsRouter.get("/", cardsController.get);

cardsRouter.post("/", validateNewCard, cardsController.post);

cardsRouter.delete("/:id", cardsController.remove);
