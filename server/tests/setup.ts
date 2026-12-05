import { readFileSync } from "node:fs";
import { pool } from "../db/pool.ts";

// Предохранитель: проверяем имя базы строго через new URL
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL не задан — запустите с .env.test");
}

const parsed = new URL(databaseUrl);
const dbName = parsed.pathname.split("/").pop() ?? "";

if (dbName !== "kanban_test") {
  throw new Error(
    `Тесты запущены не на тестовой базе (${dbName}) — прогон остановлен. Ожидается: kanban_test`
  );
}

export async function resetDb() {
  // Дополнительная проверка текущей базы через пул
  const check = await pool.query("SELECT current_database()");
  const currentDb = check.rows[0].current_database;
  if (currentDb !== "kanban_test") {
    throw new Error(
      `Пулы подключены к базе ${currentDb}, а не kanban_test. Прогон остановлен.`
    );
  }

  const schema = readFileSync(
    new URL("../db/schema.sql", import.meta.url),
    "utf8"
  );
  const seed = readFileSync(
    new URL("../db/seed.sql", import.meta.url),
    "utf8"
  );

  await pool.query(schema);
  await pool.query(seed);
}
