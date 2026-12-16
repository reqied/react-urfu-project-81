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
});
