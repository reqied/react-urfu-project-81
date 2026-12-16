import { Tag } from "./Tag.js";
import type { Field, Form } from "./types.js";

function renderField(field: Field): string {
  if (field.type === "submit") {
    return new Tag("input", { type: "submit", value: field.value }).toString();
  }
  const { name, value, attributes, label, labelHtml } = field;
  const caption = new Tag("label", { for: name, ...labelHtml }, label);
  const control =
    field.type === "textarea"
      ? new Tag("textarea", { cols: 20, rows: 40, name, ...attributes }, value)
      : new Tag("input", { name, type: "text", value, ...attributes });
  return caption.toString() + control.toString();
}

export function renderForm({ action, method, fields }: Form): string {
  return new Tag("form", { action, method }, fields.map(renderField).join("")).toString();
}
