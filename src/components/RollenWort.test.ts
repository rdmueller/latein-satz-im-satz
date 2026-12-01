import { expect, test } from "vite-plus/test";
import { klassen, rolle } from "./RollenWort.ts";

test("every role mark has a colour and a line; unknown values fall back to grey without a line", () => {
  expect(klassen("rot", "doppelt")).toEqual(["rw-farbe-rot", "rw-linie-doppelt"]);
  expect(klassen("pink", "zickzack")).toEqual(["rw-farbe-grau", "rw-linie-keine"]);
  expect(klassen(undefined, undefined)).toEqual(["rw-farbe-grau", "rw-linie-keine"]);
});

test("rolle finds a role by its id", () => {
  const rollen = [
    { id: "subjekt", name: "Subjekt", kurz: "Subjekt", frage: "Wer oder was?", farbe: "blau", linie: "einfach" },
  ];
  expect(rolle(rollen, "subjekt")?.farbe).toBe("blau");
  expect(rolle(rollen, "kern")).toBeUndefined();
});
