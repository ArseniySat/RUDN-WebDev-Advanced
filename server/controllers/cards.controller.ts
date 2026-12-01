import { createCard, deleteCard, getAllCards, toggleCardDone } from "../services/cards.service.ts";
import type { Request, Response } from "express";

export async function get(_req: Request, res: Response) {
    const ourCards = await getAllCards();

    res.json(ourCards);
}

export async function post(req: Request, res: Response) {
    const title = req.body.title;
    const newCard = await createCard(title);

    res.status(201).json(newCard);
}

export async function remove(
    req: Request<{ id: string }>,
    res: Response
) {
    const id = req.params.id;
    const numericId = parseInt(id, 10);

    if (isNaN(numericId) || numericId <= 0 || numericId > 2147483647 || String(numericId) !== id) {
        res.status(400).json({ error: "Неверный формат идентификатора" });
        return;
    }

    const isDeleted = await deleteCard(String(numericId));

    if (!isDeleted) {
        res.status(404).json({ error: "Карточка не найдена" });
        return;
    }

    res.status(204).end();
}

export async function toggleDone(
    req: Request<{ id: string }>,
    res: Response
) {
    const id = req.params.id;
    const numericId = parseInt(id, 10);

    if (isNaN(numericId) || numericId <= 0 || numericId > 2147483647 || String(numericId) !== id) {
        res.status(400).json({ error: "Неверный формат идентификатора" });
        return;
    }

    const isDone = req.body.isDone;

    const card = await toggleCardDone(String(numericId), isDone);

    if (!card) {
        res.status(404).json({ error: "Карточка не найдена" });
        return;
    }

    res.status(200).json(card);
}
