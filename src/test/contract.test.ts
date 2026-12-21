import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { r as rethinkdbTs } from "rethinkdb-ts";

import { r } from "../index.ts";

void describe("interface contract", () => {
  void it("re-exports r from rethinkdb-ts unchanged", () => {
    assert.equal(r, rethinkdbTs);
  });

  void it("builds a query without a connection", () => {
    const text = r.table("users").get("u1").toString();
    assert.match(text, /"users"/);
    assert.match(text, /"u1"/);
  });
});
