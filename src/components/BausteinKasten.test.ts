import { expect, test } from "vite-plus/test";
import { randKlasse } from "./BausteinKasten.ts";

test("the box takes the colour of its docking role, grey when it has none", () => {
  expect(randKlasse("gruen")).toBe("bk-rand-gruen");
  expect(randKlasse("orange")).toBe("bk-rand-orange");
  expect(randKlasse(undefined)).toBe("bk-rand-grau");
});
