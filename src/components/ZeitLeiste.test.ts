import { expect, test } from "vite-plus/test";
import { zone, zonen } from "./ZeitLeiste.ts";

test("vorzeitig lies before the core, gleichzeitig on it, nachzeitig after it", () => {
  expect(zone("vorzeitig")).toBe(0);
  expect(zone("gleichzeitig")).toBe(1);
  expect(zone("nachzeitig")).toBe(2);
  expect(zone("unbekannt")).toBe(1);
  const z = zonen([
    { text: "geschlafen hat", zeit: "vorzeitig" },
    { text: "schläft", zeit: "gleichzeitig" },
  ]);
  expect(z.map((x) => x.map((h) => h.text))).toEqual([["geschlafen hat"], ["schläft"], []]);
});
