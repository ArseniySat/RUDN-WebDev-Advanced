import { Router } from "express";
import * as cardsController from "../controllers/cards.controller.ts";
import { validateNewCard } from "../middleware/validateNewCard.ts";
import { validateToggleDone } from "../middleware/validateToggleDone.ts";

export const cardsRouter = Router();

cardsRouter.get("/", cardsController.get);

cardsRouter.post("/", validateNewCard, cardsController.post);

cardsRouter.patch("/:id", validateToggleDone, cardsController.toggleDone);

cardsRouter.delete("/:id", cardsController.remove);
