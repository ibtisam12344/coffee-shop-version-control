const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateTotal } = require("../app.js");

test("coffee and sandwich total is 500", () => {
  assert.equal(calculateTotal(true, true), 500);
});

test("coffee only total is 200", () => {
  assert.equal(calculateTotal(true, false), 200);
});

test("sandwich only total is 300", () => {
  assert.equal(calculateTotal(false, true), 300);
});

test("no selected items total is zero", () => {
  assert.equal(calculateTotal(false, false), 0);
});
