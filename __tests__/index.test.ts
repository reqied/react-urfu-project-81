import { describe, expect, it } from "vitest";
import HexletCode from "../src";

const template = { name: "rob", job: "hexlet", gender: "m" };

describe("formFoe tests", () => {
  it("empty form", () => {
    const form = HexletCode.formFor(template, {}, () => {});
    expect(form).toBe('<form action="#" method="post"></form>');
  });
  it("user endpoint", () => {
    const form = HexletCode.formFor(template, { url: "/users" }, () => {});
    expect(form).toBe('<form action="/users" method="post"></form>');
  });
  it("creates a text input", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("name");
    });

    expect(form).toBe(
      '<form action="#" method="post"><input name="name" type="text" value="rob"></form>',
    );
  });

  it("creates a textarea with default attributes", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("job", { as: "textarea" });
    });

    expect(form).toBe(
      '<form action="#" method="post"><textarea cols="20" rows="40" name="job">hexlet</textarea></form>',
    );
  });

  it("creates multiple fields in the specified order", () => {
    const form = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<input name="name" type="text" value="rob">' +
        '<textarea cols="20" rows="40" name="job">hexlet</textarea>' +
        "</form>",
    );
  });

  it("adds custom input attributes", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("name", { class: "user-input" });
      f.input("job");
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<input name="name" type="text" value="rob" class="user-input">' +
        '<input name="job" type="text" value="hexlet">' +
        "</form>",
    );
  });

  it("overrides default textarea attributes", () => {
    const form = HexletCode.formFor(template, { url: "#" }, (f) => {
      f.input("job", { as: "textarea", rows: 50, cols: 50 });
    });

    expect(form).toBe(
      '<form action="#" method="post"><textarea cols="50" rows="50" name="job">hexlet</textarea></form>',
    );
  });

  it("creates an input with an empty value", () => {
    const form = HexletCode.formFor({ name: "" }, {}, (f) => {
      f.input("name");
    });

    expect(form).toBe(
      '<form action="#" method="post"><input name="name" type="text" value=""></form>',
    );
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
});
