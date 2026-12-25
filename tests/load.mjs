/** Load the site's plain browser scripts into a sandbox whose clock is fixed. */
import { readFileSync } from "node:fs";
import vm from "node:vm";

const ROOT = new URL("..", import.meta.url);

/** Return a Date class for which "now" is always the given local time. */
function fixedClock(local) {
  const instant = new Date(local).getTime();
  return class extends Date {
    constructor(...args) {
      super(...(args.length ? args : [instant]));
    }
    static now() {
      return instant;
    }
  };
}

/** Run the scripts in order and return the named globals they declare. */
export function load(scripts, names, local = "2026-11-24T10:20:00") {
  const source = scripts.map((path) => readFileSync(new URL(path, ROOT), "utf8")).join("\n");
  const sandbox = { Date: fixedClock(local), console };
  sandbox.window = sandbox;
  return vm.runInNewContext(`${source}\n;({ ${names.join(", ")} })`, sandbox);
}
