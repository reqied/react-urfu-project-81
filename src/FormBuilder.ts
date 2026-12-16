import { Tag } from "./Tag.js";

interface InputOptions {
  as?: "input" | "textarea";
  [key: string]: string | number;
}

export class FormBuilder {
  private readonly fields: Tag[] = [];

  constructor(private readonly template: Record<string, string>) {}

  input(name: string, options: InputOptions = {}): void {
    if (!Object.hasOwn(this.template, name)) {
      throw new Error(`Field '${name}' does not exist in the template.`);
    }

    const value = this.template[name]!;
    const { as = "input", ...attributes } = options;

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
}
