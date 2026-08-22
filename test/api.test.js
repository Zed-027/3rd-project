import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../src/app.js";

test("health endpoint returns ok", async () => {
  const app = createApp();
  const res = await request(app).get("/api/health");
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { status: "ok" });
});

test("tasks start empty", async () => {
  const app = createApp();
  const res = await request(app).get("/api/tasks");
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, []);
});

test("full task lifecycle: create, toggle, delete", async () => {
  const app = createApp();

  const created = await request(app)
    .post("/api/tasks")
    .send({ title: "Write docs" });
  assert.equal(created.status, 201);
  assert.equal(created.body.title, "Write docs");
  assert.equal(created.body.done, false);
  const id = created.body.id;

  const listed = await request(app).get("/api/tasks");
  assert.equal(listed.body.length, 1);

  const toggled = await request(app).patch(`/api/tasks/${id}`);
  assert.equal(toggled.status, 200);
  assert.equal(toggled.body.done, true);

  const removed = await request(app).delete(`/api/tasks/${id}`);
  assert.equal(removed.status, 204);

  const empty = await request(app).get("/api/tasks");
  assert.deepEqual(empty.body, []);
});

test("rejects blank task titles", async () => {
  const app = createApp();
  const res = await request(app).post("/api/tasks").send({ title: "   " });
  assert.equal(res.status, 400);
});

test("returns 404 for unknown task", async () => {
  const app = createApp();
  const res = await request(app).patch("/api/tasks/999");
  assert.equal(res.status, 404);
});
