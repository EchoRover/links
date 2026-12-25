/** Rules that decide which shuttle leaves next. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { load } from "./load.mjs";

const NAMES = ["SCHEDULES", "dayKey", "todayKey", "nowMinutes", "trips", "to12h"];
const busAt = (local) => load(["js/bus-data.js"], NAMES, local);
const runs = (bus, key, direction) => bus.trips(bus.SCHEDULES[key], bus.SCHEDULES[key].dirs[direction]);
const liveRuns = (bus, key, direction) => Array.from(runs(bus, key, direction).all);

test("ten past midnight still belongs to the previous service day", () => {
  const bus = busAt("2026-11-27T00:10:00");
  assert.equal(bus.todayKey(), "weekday");
  assert.equal(bus.nowMinutes(), 24 * 60 + 10);
});

test("the service day changes at 3 AM", () => {
  assert.equal(busAt("2026-11-27T02:59:00").todayKey(), "weekday");
  assert.equal(busAt("2026-11-27T03:00:00").todayKey(), "friday");
});

test("a run after midnight is still ahead at ten past twelve", () => {
  const bus = busAt("2026-11-25T00:10:00");
  const ahead = liveRuns(bus, bus.todayKey(), "toCampus").filter((run) => run.mins > bus.nowMinutes());
  assert.equal(bus.to12h(ahead[0].time), "12:20 AM");
});

test("no Friday shuttle leaves during the prayer break", () => {
  const bus = busAt("2026-11-27T10:00:00");
  for (const direction of ["toCampus", "toDorms"]) {
    const during = liveRuns(bus, "friday", direction).filter((run) => run.mins >= 12 * 60 + 30 && run.mins < 13 * 60 + 15);
    assert.deepEqual(during.map((run) => run.time), []);
  }
});

test("a dated special timetable applies on its date only", () => {
  const bus = busAt("2026-11-13T10:00:00");
  const weekend = bus.dayKey(new Date(2026, 10, 21));
  assert.equal(weekend, "weekend");
  assert.notEqual(bus.dayKey(new Date(2026, 10, 14)), weekend);
});

test("every timetable lists its runs in time order", () => {
  const bus = busAt("2026-11-24T10:00:00");
  for (const key of Object.keys(bus.SCHEDULES)) {
    for (const direction of ["toCampus", "toDorms"]) {
      const minutes = Array.from(runs(bus, key, direction).every, (run) => run.mins);
      assert.ok(minutes.length > 0, `${key} ${direction} is empty`);
      assert.deepEqual(minutes, [...minutes].sort((a, b) => a - b), `${key} ${direction}`);
    }
  }
});
