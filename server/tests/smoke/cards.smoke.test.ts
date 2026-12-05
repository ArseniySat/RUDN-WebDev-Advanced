import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import { app } from "../../app.ts";
import { pool } from "../../db/pool.ts";
import { resetDb } from "../../tests/setup.ts";

beforeEach(resetDb);

afterAll(async () => {
  await pool.end();
});

describe("smoke: GET /cards", () => {
  it("отвечает 200 и возвращает JSON-массив", async () => {
    const res = await request(app).get("/cards");

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
