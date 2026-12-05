import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import { app } from "../app.ts";
import { pool } from "../db/pool.ts";
import { resetDb } from "./setup.ts";

beforeEach(resetDb);

afterAll(async () => {
  await pool.end();
});

describe("GET /cards", () => {
  it("отвечает 200 и возвращает карточки из фикстуры с правильными полями и типами", async () => {
    const res = await request(app).get("/cards");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(3);

    // Проверяем содержимое, а не только количество
    const titles = res.body.map((c: { title: string }) => c.title);
    expect(titles).toContain("Спроектировать структуру доски");
    expect(titles).toContain("Подключить доску к серверу");
    expect(titles).toContain("Добавить фильтр выполненных карточек");

    // Проверяем поля и типы
    const card = res.body[0] as Record<string, unknown>;
    expect(typeof card.id).toBe("string");
    expect(typeof card.title).toBe("string");
    expect(typeof card.isDone).toBe("boolean");
    expect(typeof card.isUrgent).toBe("boolean");
  });
});

describe("POST /cards", () => {
  it("создаёт карточку с 201, выданным id и начальными значениями флагов", async () => {
    const res = await request(app)
      .post("/cards")
      .send({ title: "Новая карточка" });

    expect(res.status).toBe(201);
    expect(typeof res.body.id).toBe("string");
    expect(res.body.title).toBe("Новая карточка");
    expect(res.body.isDone).toBe(false);
    expect(res.body.isUrgent).toBe(false);

    // Находим сохранённую карточку по возвращённому id и сравниваем с ответом создания
    const getRes = await request(app).get("/cards");
    const savedCard = getRes.body.find((c: { id: string }) => c.id === res.body.id);
    expect(savedCard).toBeDefined();
    expect(savedCard.title).toBe(res.body.title);
    expect(savedCard.isDone).toBe(res.body.isDone);
    expect(savedCard.isUrgent).toBe(res.body.isUrgent);
  });
});

describe("PATCH /cards/:id", () => {
  it("переключает isDone существующей карточки и сохраняет изменение", async () => {
    // Исходное состояние: карточка id=2 имеет isDone=false
    const patchRes = await request(app)
      .patch("/cards/2")
      .send({ isDone: true });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.isDone).toBe(true);

    // После PATCH запрашиваем GET /cards и находим карточку по id
    const getRes = await request(app).get("/cards");
    const card = getRes.body.find((c: { id: string }) => c.id === "2");
    expect(card).toBeDefined();
    expect(card.isDone).toBe(true);
    // Проверяем сохранение остальных полей
    expect(card.title).toBe("Подключить доску к серверу");
    expect(card.isUrgent).toBe(true);

    // Переключаем обратно
    const patchBackRes = await request(app)
      .patch("/cards/2")
      .send({ isDone: false });

    expect(patchBackRes.status).toBe(200);
    expect(patchBackRes.body.isDone).toBe(false);

    // Проверяем сохранение isDone и остальных полей после второго переключения
    const getRes2 = await request(app).get("/cards");
    const card2 = getRes2.body.find((c: { id: string }) => c.id === "2");
    expect(card2).toBeDefined();
    expect(card2.isDone).toBe(false);
    expect(card2.title).toBe("Подключить доску к серверу");
    expect(card2.isUrgent).toBe(true);
  });
});

describe("DELETE /cards/:id", () => {
  it("удаляет карточку с 204 и пустым телом, последующий GET не содержит её", async () => {
    // Получаем исходный список
    const initialRes = await request(app).get("/cards");
    const initialCards = initialRes.body;

    // Удаляем карточку id=3
    const delRes = await request(app).delete("/cards/3");

    expect(delRes.status).toBe(204);
    expect(delRes.text).toBe("");

    // После DELETE сравниваем полный список с исходным, исключая удаляемую карточку
    const getRes = await request(app).get("/cards");
    expect(getRes.status).toBe(200);
    expect(getRes.body.length).toBe(initialCards.length - 1);

    const expectedIds = initialCards
      .map((c: { id: string }) => c.id)
      .filter((id: string) => id !== "3");
    const actualIds = getRes.body.map((c: { id: string }) => c.id);
    expect(actualIds).toEqual(expectedIds);

    // Проверяем, что остальные карточки не изменились
    for (const expected of initialCards) {
      if (expected.id === "3") continue;
      const actual = getRes.body.find((c: { id: string }) => c.id === expected.id);
      expect(actual).toBeDefined();
      expect(actual.title).toBe(expected.title);
      expect(actual.isDone).toBe(expected.isDone);
      expect(actual.isUrgent).toBe(expected.isUrgent);
    }
  });
});

describe("GET /cards?hideDone=true", () => {
  it("возвращает только невыполненные карточки", async () => {
    const res = await request(app).get("/cards?hideDone=true");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    // В seed.sql одна карточка выполнена (id=1), две — нет
    expect(res.body.length).toBe(2);

    // Проверяем точный набор: ни одна карточка не имеет isDone=true
    for (const card of res.body) {
      expect(card.isDone).toBe(false);
    }

    // Проверяем, что это именно невыполненные карточки
    const titles = res.body.map((c: { title: string }) => c.title);
    expect(titles).toContain("Подключить доску к серверу");
    expect(titles).toContain("Добавить фильтр выполненных карточек");
    expect(titles).not.toContain("Спроектировать структуру доски");
  });

  it("hideDone=false возвращает все карточки", async () => {
    const res = await request(app).get("/cards?hideDone=false");

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(3);

    // Проверяем, что все карточки на месте
    const titles = res.body.map((c: { title: string }) => c.title);
    expect(titles).toContain("Спроектировать структуру доски");
    expect(titles).toContain("Подключить доску к серверу");
    expect(titles).toContain("Добавить фильтр выполненных карточек");
  });
});
