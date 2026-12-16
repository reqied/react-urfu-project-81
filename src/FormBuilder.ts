import { Tag } from "./Tag.js";

type Attributes = Record<string, string | number>;

interface InputOptions {
  as?: "input" | "textarea";
  [key: string]: string | number | Attributes | undefined;
  label?: string;
  labelHtml?: Attributes;
}

export class FormBuilder {
  private readonly fields: Tag[] = [];

  constructor(private readonly template: Record<string, string>) {}

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const value = this.template[name]!;
    const {
      as = "input",
      label = name.charAt(0).toUpperCase() + name.slice(1),
      labelHtml = {},
      ...rest
    } = options;
    const attributes: Attributes = {};

    for (const [key, value] of Object.entries(rest)) {
      if (typeof value === "string" || typeof value === "number") {
        attributes[key] = value;
      }
    }
    this.fields.push(new Tag("label", { for: name, ...labelHtml }, label));

    if (as === "textarea") {
      this.fields.push(
        new Tag(
          "textarea",
          {
            cols: 20,
            rows: 40,
            name,
            ...attributes,
          },
          value,
        ),
      );
      return;
    }

    this.fields.push(
      new Tag("input", {
        name,
        type: "text",
        value,
        ...attributes,
      }),
    );
  }

  toString(): string {
    return this.fields.join("");
  }

  submit(value: string = "Save") {
    this.fields.push(new Tag("input", { type: "submit", value }));
  }
}
