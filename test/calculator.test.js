const { test } = require("node:test");
const assert = require("node:assert/strict");

const { add, divide } = require("../src/calculator");

test("add two numbers", () => {
  assert.equal(add(2, 3), 5);
});

test("divide two numbers", () => {
  assert.equal(divide(10, 2), 5);
});

test("divide by zero should throw error", () => {
  assert.throws(() => divide(10, 0));
});
