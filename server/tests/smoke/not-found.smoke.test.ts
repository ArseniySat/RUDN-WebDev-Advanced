import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import { app } from "../../app.ts";
import { pool } from "../../db/pool.ts";
import { resetDb } from "../../tests/setup.ts";

beforeEach(resetDb);

afterAll(async () => {
  await pool.end();
});

describe("smoke: 404", () => {
  it("GET /route-that-does-not-exist отвечает 404 с непустой строкой error", async () => {
    const res = await request(app).get("/route-that-does-not-exist");

    expect(res.status).toBe(404);
    expect(typeof res.body.error).toBe("string");
    expect(res.body.error.length).toBeGreaterThan(0);
  });
});
