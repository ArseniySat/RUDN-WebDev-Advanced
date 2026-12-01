import { pool } from "../db/pool.ts";
import type { Card } from "../types/card.ts";

export type CardRow = {
    id: number;
    title: string;
    is_done: boolean;
    is_urgent: boolean;
};

function toCard(row: CardRow): Card {
    return {
        id: String(row.id),
        title: row.title,
        isDone: row.is_done,
        isUrgent: row.is_urgent,
    };
}

export async function findAll(filterHideDone: boolean): Promise<Card[]> {
    if (filterHideDone) {
        const result = await pool.query<CardRow>(
            "SELECT id, title, is_done, is_urgent FROM cards WHERE is_done = $1 ORDER BY id ASC",
            [false]
        );

        return result.rows.map(toCard);
    }

    const result = await pool.query<CardRow>(
        "SELECT id, title, is_done, is_urgent FROM cards ORDER BY id ASC"
    );

    return result.rows.map(toCard);
}

export async function createCard(title: string, owner_id: number): Promise<Card> {
    const result = await pool.query<CardRow>(
        "INSERT INTO cards (title, is_done, is_urgent, owner_id) VALUES ($1, false, false, $2) RETURNING id, title, is_done, is_urgent",
        [title, owner_id]
    );

    return toCard(result.rows[0]);
}

export async function deleteById(id: number): Promise<boolean> {
    const result = await pool.query(
        "DELETE FROM cards WHERE id = $1",
        [id]
    );

    return result.rowCount !== null && result.rowCount > 0;
}

export async function toggleDone(id: number, isDone: boolean): Promise<Card | null> {
    const result = await pool.query<CardRow>(
        "UPDATE cards SET is_done = $1 WHERE id = $2 RETURNING id, title, is_done, is_urgent",
        [isDone, id]
    );

    if (result.rows.length === 0) {
        return null;
    }

    return toCard(result.rows[0]);
}
