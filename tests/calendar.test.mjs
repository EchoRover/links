/** Which weekday's classes a date runs, including holidays and make-up days. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "./load.mjs";

const { classDay } = load(["js/gen/data.js"], ["classDay"]);
const THURSDAY = 4;
const FRIDAY = 5;

test("an ordinary weekday runs its own timetable", () => {
  assert.equal(classDay(new Date(2026, 10, 24)), 2);
});

test("weekends and holidays run no classes", () => {
  assert.equal(classDay(new Date(2026, 10, 28)), null);
  assert.equal(classDay(new Date(2026, 11, 2)), null);
});

test("make-up days run another weekday's timetable", () => {
  assert.equal(classDay(new Date(2026, 10, 30)), THURSDAY);
  assert.equal(classDay(new Date(2026, 11, 1)), FRIDAY);
});
