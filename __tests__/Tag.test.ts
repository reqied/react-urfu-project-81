import { describe, expect, it } from "vitest";
import { Tag } from "../src/Tag";

describe("Tag tests", () => {
  it("creates void tag w/o attributes", () => {
    const tag = new Tag("br").toString();
    expect(tag).toBe("<br>");
  });
  it("creates void tag with one attribute", () => {
    const tag = new Tag("img", { src: "path/to/image" }).toString();
    expect(tag).toBe(`<img src="path/to/image">`);
  });
  it("creates void tag with some attributes", () => {
    const tag = new Tag("input", { type: "submit", value: "Save" }).toString();
    expect(tag).toBe(`<input type="submit" value="Save">`);
  });
  it("creates pair tag w/o attributes", () => {
    const tag = new Tag("label", {}, "Email").toString();
    expect(tag).toBe(`<label>Email</label>`);
  });
  it("creates pair tag with one attribute", () => {
    const tag = new Tag("label", { for: "email" }, "Email").toString();
    expect(tag).toBe(`<label for="email">Email</label>`);
  });
  it("creates pair tag w/o value and attributes", () => {
    const tag = new Tag("div").toString();
    expect(tag).toBe(`<div></div>`);
  });
});
