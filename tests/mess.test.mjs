/** Rules that decide which menu is on the page and which meal is being served. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "./load.mjs";

const SCRIPTS = ["js/gen/mess.js", "js/mess-data.js"];
const NAMES = ["messWeekOf", "messStatus", "messMenu", "MESS_DAYS"];
const mess = load(SCRIPTS, NAMES);

test("the two-week menu flips every Monday and holds for the whole week", () => {
  const monday = new Date(2026, 10, 2);
  const weekOn = (offset) => mess.messWeekOf(new Date(2026, 10, 2 + offset));
  const first = mess.messWeekOf(monday);
  for (let day = 0; day < 7; day += 1) assert.equal(weekOn(day), first);
  assert.notEqual(weekOn(7), first);
  assert.equal(weekOn(14), first);
  assert.notEqual(weekOn(-1), first);
});

test("breakfast ends half an hour later at the weekend", () => {
  const at = (day) => mess.messStatus(new Date(2026, 10, day, 9, 15));
  assert.equal(at(24).now, null);
  assert.equal(at(28).now.meal, "breakfast");
});

test("after dinner the next meal is tomorrow's breakfast", () => {
  const status = mess.messStatus(new Date(2026, 10, 24, 21, 30));
  assert.equal(status.now, null);
  assert.equal(status.next.meal, "breakfast");
  assert.equal(status.tomorrow, true);
  assert.equal(status.untilNext, 9 * 60 + 30);
});

test("every meal of the rotation has dishes on every day", () => {
  for (const week of [1, 2]) {
    for (const meal of ["breakfast", "lunch", "dinner"]) {
      for (const day of mess.MESS_DAYS) {
        assert.ok(mess.messMenu(week, meal, day).length > 0, `week ${week} ${meal} ${day}`);
      }
    }
  }
});
