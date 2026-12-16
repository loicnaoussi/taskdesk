import assert from "node:assert/strict";
import { test } from "node:test";
import { readHidden, setHidden, SIDE_ROWS, SIDEBAR_GROUP_ROWS } from "./sidehide.ts";

test("readHidden: nothing, broken or unknown input hides nothing", () => {
  assert.deepEqual(readHidden(null), []);
  assert.deepEqual(readHidden(""), []);
  assert.deepEqual(readHidden("{"), []);
  assert.deepEqual(readHidden('{"later":true}'), []);
  assert.deepEqual(readHidden('["nope", 3]'), []);
});

test("readHidden: known rows once, in sidebar order", () => {
  assert.deepEqual(readHidden('["bots","later","bots","x"]'), ["later", "bots"]);
});

test("setHidden: hide and show again", () => {
  const a = setHidden([], "inbox", true);
  assert.deepEqual(a, ["inbox"]);
  const b = setHidden(a, "later", true);
  assert.deepEqual(b, ["later", "inbox"]);
  assert.deepEqual(setHidden(b, "later", true), ["later", "inbox"]);
  assert.deepEqual(setHidden(b, "inbox", false), ["later"]);
  assert.deepEqual(setHidden([], "todos", false), []);
});

test("To-dos has its one switch on Settings › To-dos, not under App › Sidebar; its saved hide still counts", () => {
  assert.ok(!SIDEBAR_GROUP_ROWS.includes("todos"));
  assert.ok(SIDE_ROWS.includes("todos"));
  assert.deepEqual(readHidden('["todos"]'), ["todos"]);
});
