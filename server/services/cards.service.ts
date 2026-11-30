import { randomUUID } from "node:crypto";
import type { Card } from "../types/card.ts";

let cards: Card[] = [
    {
  id: "1",
  title: "Спроектировать структуру доски",
  isDone: true,
  isUrgent: false,
},
{
  id: "2",
  title: "Подключить доску к серверу",
  isDone: false,
  isUrgent: true,
},
{
  id: "3",
  title: "Добавить фильтр выполненных карточек",
  isDone: false,
  isUrgent: false,
},
];

export async function getAllCards(): Promise<Card[]> {
    return cards;
}

export async function createCard(title: string): Promise<Card> {
    const newCard: Card = {
        id: randomUUID(),
        title,
        isDone: false,
        isUrgent: false,
    };

    cards.push(newCard);

    return newCard;
}

export async function deleteCard(id: string): Promise<boolean> {
    const before = cards.length;
    const newCards = cards.filter(
        card => card.id !== id
    );

    cards = newCards;

    return newCards.length !== before;
}