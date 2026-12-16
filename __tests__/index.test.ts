import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import HexletCode from "../src/index.js";

function fixture(name: string): string {
  return readFileSync(new URL(`./__fixtures__/${name}.txt`, import.meta.url), "utf8").trimEnd();
}

const template = { name: "rob", job: "hexlet", gender: "m" };

describe("formFoe tests", () => {
  it("empty form", () => {
    const form = HexletCode.formFor(template, {}, () => {});
    expect(form).toBe(fixture("empty"));
  });
  it("user endpoint", () => {
    const form = HexletCode.formFor(template, { url: "/users" }, () => {});
    expect(form).toBe(fixture("endpoint"));
  });
  it("creates a text input", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("name");
    });

    expect(form).toBe(fixture("input"));
  });

  it("creates a textarea with default attributes", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("job", { as: "textarea" });
    });

    expect(form).toBe(fixture("textarea"));
  });

  it("creates multiple fields in the specified order", () => {
    const form = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
    });

    expect(form).toBe(fixture("multiple"));
  });

  it("adds custom input attributes", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("name", { class: "user-input" });
      f.input("job");
    });

    expect(form).toBe(fixture("attributes"));
  });

  it("overrides default textarea attributes", () => {
    const form = HexletCode.formFor(template, { url: "#" }, (f) => {
      f.input("job", { as: "textarea", rows: 50, cols: 50 });
    });

    expect(form).toBe(fixture("dimensions"));
  });

  it("creates an input with an empty value", () => {
    const form = HexletCode.formFor({ name: "" }, {}, (f) => {
      f.input("name");
    });

    expect(form).toBe(fixture("empty-value"));
  });

  it("throws an error for a missing field", () => {
    expect(() => {
      HexletCode.formFor(template, { url: "/users" }, (f) => {
        f.input("name");
        f.input("job", { as: "textarea" });
        f.input("age");
      });
    }).toThrow("Field 'age' does not exist in the template.");
  });

  it("creates a submit button with default text", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.submit();
    });

    expect(form).toBe(fixture("submit"));
  });

  it("creates a submit button with custom text", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.submit("Wow");
    });

    expect(form).toBe(fixture("custom-submit"));
  });

  it("creates a custom label", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("job", { label: "Profession" });
    });

    expect(form).toBe(fixture("label"));
  });

  it("adds custom attributes to a label", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("job", {
        label: "Profession",
        labelHtml: { class: "label-lg" },
      });
      f.submit();
    });

    expect(form).toBe(fixture("label-attributes"));
  });

  it("creates a complete form", () => {
    const form = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
      f.submit();
    });

    expect(form).toBe(fixture("complete"));
  });
});
