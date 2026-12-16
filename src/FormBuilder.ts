import type { Field, Form, FormOptions, InputOptions } from "./types.js";

export class FormBuilder {
  private fields: readonly Field[] = [];

  constructor(private readonly template: Readonly<Record<string, string>>) {}

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const {
      as,
      label = name.charAt(0).toUpperCase() + name.slice(1),
      labelHtml = {},
      ...rest
    } = options;
    const attributes = Object.fromEntries(
      Object.entries(rest).filter(
        (entry): entry is [string, string | number] =>
          typeof entry[1] === "string" || typeof entry[1] === "number",
      ),
    );
    const field: Field = {
      type: as === "textarea" ? "textarea" : "text",
      name,
      value: this.template[name]!,
      label,
      labelHtml: { ...labelHtml },
      attributes,
    };
    this.fields = [...this.fields, field];
  }

  submit(value = "Save"): void {
    this.fields = [...this.fields, { type: "submit", value }];
  }

  build(options: FormOptions): Form {
    return { action: options.url ?? "#", method: options.method ?? "post", fields: this.fields };
  }
}
