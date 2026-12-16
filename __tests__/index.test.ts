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
      '<form action="#" method="post">' +
        '<label for="name">Name</label>' +
        '<input name="name" type="text" value="rob">' +
        "</form>",
    );
  });

  it("creates a textarea with default attributes", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("job", { as: "textarea" });
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<label for="job">Job</label>' +
        '<textarea cols="20" rows="40" name="job">hexlet</textarea>' +
        "</form>",
    );
  });

  it("creates multiple fields in the specified order", () => {
    const form = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<label for="name">Name</label>' +
        '<input name="name" type="text" value="rob">' +
        '<label for="job">Job</label>' +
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
        '<label for="name">Name</label>' +
        '<input name="name" type="text" value="rob" class="user-input">' +
        '<label for="job">Job</label>' +
        '<input name="job" type="text" value="hexlet">' +
        "</form>",
    );
  });

  it("overrides default textarea attributes", () => {
    const form = HexletCode.formFor(template, { url: "#" }, (f) => {
      f.input("job", { as: "textarea", rows: 50, cols: 50 });
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<label for="job">Job</label>' +
        '<textarea cols="50" rows="50" name="job">hexlet</textarea>' +
        "</form>",
    );
  });

  it("creates an input with an empty value", () => {
    const form = HexletCode.formFor({ name: "" }, {}, (f) => {
      f.input("name");
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<label for="name">Name</label>' +
        '<input name="name" type="text" value="">' +
        "</form>",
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

  it("creates a submit button with default text", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.submit();
    });

    expect(form).toBe('<form action="#" method="post"><input type="submit" value="Save"></form>');
  });

  it("creates a submit button with custom text", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.submit("Wow");
    });

    expect(form).toBe('<form action="#" method="post"><input type="submit" value="Wow"></form>');
  });

  it("creates a custom label", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("job", { label: "Profession" });
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<label for="job">Profession</label>' +
        '<input name="job" type="text" value="hexlet">' +
        "</form>",
    );
  });

  it("adds custom attributes to a label", () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input("job", {
        label: "Profession",
        labelHtml: { class: "label-lg" },
      });
      f.submit();
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<label for="job" class="label-lg">Profession</label>' +
        '<input name="job" type="text" value="hexlet">' +
        '<input type="submit" value="Save">' +
        "</form>",
    );
  });

  it("creates a complete form", () => {
    const form = HexletCode.formFor(template, { method: "post" }, (f) => {
      f.input("name");
      f.input("job", { as: "textarea" });
      f.submit();
    });

    expect(form).toBe(
      '<form action="#" method="post">' +
        '<label for="name">Name</label>' +
        '<input name="name" type="text" value="rob">' +
        '<label for="job">Job</label>' +
        '<textarea cols="20" rows="40" name="job">hexlet</textarea>' +
        '<input type="submit" value="Save">' +
        "</form>",
    );
  });
});
