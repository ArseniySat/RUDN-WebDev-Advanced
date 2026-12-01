import * as cardsRepository from "../repositories/cards.repository.ts";
import type { Card } from "../types/card.ts";

// Временно, до темы 6: пока входа нет, все карточки создаёт один и тот же пользователь.
// Это id пользователя из seed.sql — после npm run db:reset он всегда равен 1.
const CURRENT_USER_ID = 1;

export async function getAllCards(filterHideDone: boolean): Promise<Card[]> {
    return cardsRepository.findAll(filterHideDone);
}

export async function createCard(title: string): Promise<Card> {
    return cardsRepository.createCard(title, CURRENT_USER_ID);
}

export async function deleteCard(id: string): Promise<boolean> {
    const numericId = parseInt(id, 10);

    return cardsRepository.deleteById(numericId);
}

export async function toggleCardDone(id: string, isDone: boolean): Promise<Card | null> {
    const numericId = parseInt(id, 10);

    return cardsRepository.toggleDone(numericId, isDone);
}
