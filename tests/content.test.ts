import { describe, expect, it } from "vitest";
import { en } from "@/content/en";
import { nl } from "@/content/nl";

/** Flatten to "a.b[0].c" -> string so we can compare shapes and spot empty copy. */
function flatten(value: unknown, path = ""): Record<string, string> {
  if (typeof value === "string") return { [path]: value };
  if (Array.isArray(value)) return Object.assign({}, ...value.map((v, i) => flatten(v, `${path}[${i}]`)));
  if (value && typeof value === "object")
    return Object.assign({}, ...Object.entries(value).map(([k, v]) => flatten(v, path ? `${path}.${k}` : k)));
  return {};
}

describe("content", () => {
  const a = flatten(nl);
  const b = flatten(en);

  it("has identical key structure in nl and en", () => {
    expect(Object.keys(b).sort()).toEqual(Object.keys(a).sort());
  });
  it("has no empty strings", () => {
    for (const [k, v] of [...Object.entries(a), ...Object.entries(b)]) expect(v.trim(), k).not.toBe("");
  });
  it("actually translates (most strings differ between languages)", () => {
    const same = Object.keys(a).filter((k) => a[k] === b[k]);
    // Names, numbers and addresses legitimately match; copy must not.
    expect(same.length / Object.keys(a).length).toBeLessThan(0.1);
  });
  it("keeps page titles and descriptions SEO-sized", () => {
    for (const d of [nl, en]) {
      for (const [key, p] of Object.entries(d.pages)) {
        expect(p.title.length, `${key} title`).toBeLessThanOrEqual(60);
        expect(p.description.length, `${key} description`).toBeLessThanOrEqual(175);
        expect(p.description.length, `${key} description`).toBeGreaterThan(40);
      }
    }
  });
});
