import { describe, expect, it } from "vitest";
import { fieldErrors, leadSchema } from "@/lib/lead-schema";

const valid = {
  name: "  Jan   de Vries ",
  email: " Jan@Example.NL ",
  phone: "",
  postcode: "1011ab",
  houseNumber: "12A",
  locale: "nl",
  consent: true,
};

describe("leadSchema", () => {
  it("accepts a valid lead and normalizes fields", () => {
    const r = leadSchema.safeParse(valid);
    expect(r.success).toBe(true);
    if (!r.success) return;
    expect(r.data.name).toBe("Jan de Vries");
    expect(r.data.email).toBe("jan@example.nl");
    expect(r.data.postcode).toBe("1011 AB");
    expect(r.data.propertyType).toBe("home");
    expect(r.data.phone).toBe("");
    expect(r.data.message).toBe("");
  });

  it.each([
    ["1011 AB", "1011 AB"],
    ["1011AB", "1011 AB"],
    ["9999 zz", "9999 ZZ"],
  ])("normalizes postcode %s", (input, expected) => {
    const r = leadSchema.parse({ ...valid, postcode: input });
    expect(r.postcode).toBe(expected);
  });

  it.each(["0123 AB", "101 AB", "1011 A", "1011 ABC", "ABCD 12", ""])("rejects postcode %j", (postcode) => {
    const r = leadSchema.safeParse({ ...valid, postcode });
    expect(r.success).toBe(false);
    if (!r.success) expect(fieldErrors(r.error).postcode).toBe("postcode");
  });

  it.each(["12", "12A", "12-3", "7 b", "1234"])("accepts house number %j", (houseNumber) => {
    expect(leadSchema.safeParse({ ...valid, houseNumber }).success).toBe(true);
  });

  it.each(["", "A", "12 34 56 78 90 12", "abc"])("rejects house number %j", (houseNumber) => {
    expect(leadSchema.safeParse({ ...valid, houseNumber }).success).toBe(false);
  });

  it("requires explicit consent", () => {
    for (const consent of [false, undefined, "true", 1]) {
      const r = leadSchema.safeParse({ ...valid, consent });
      expect(r.success).toBe(false);
      if (!r.success) expect(fieldErrors(r.error).consent).toBe("consent");
    }
  });

  it("rejects bad emails with a stable code", () => {
    const r = leadSchema.safeParse({ ...valid, email: "not-an-email" });
    expect(r.success).toBe(false);
    if (!r.success) expect(fieldErrors(r.error).email).toBe("email");
  });

  it("reports missing fields as required", () => {
    const r = leadSchema.safeParse({ locale: "nl", consent: true });
    expect(r.success).toBe(false);
    if (!r.success) {
      const e = fieldErrors(r.error);
      expect(e.name).toBe("required");
      expect(e.email).toBe("required");
      expect(e.postcode).toBe("required");
      expect(e.houseNumber).toBe("required");
    }
  });

  it("validates optional phone only when present", () => {
    expect(leadSchema.safeParse({ ...valid, phone: "+31 6 1234 5678" }).success).toBe(true);
    expect(leadSchema.safeParse({ ...valid, phone: "(020) 123 4567" }).success).toBe(true);
    expect(leadSchema.safeParse({ ...valid, phone: "abc" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, phone: "123" }).success).toBe(false);
  });

  it("rejects unknown locale and property type", () => {
    expect(leadSchema.safeParse({ ...valid, locale: "de" }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, propertyType: "castle" }).success).toBe(false);
  });

  it("caps message length", () => {
    expect(leadSchema.safeParse({ ...valid, message: "x".repeat(1000) }).success).toBe(true);
    expect(leadSchema.safeParse({ ...valid, message: "x".repeat(1001) }).success).toBe(false);
  });
});
