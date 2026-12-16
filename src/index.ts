import { FormBuilder } from "./FormBuilder.js";
import { renderForm } from "./HtmlRenderer.js";
import type { FormOptions } from "./types.js";

export default class HexletCode {
  static formFor(
    template: Record<string, string>,
    options: FormOptions,
    callback: (form: FormBuilder) => void,
  ): string {
    const builder = new FormBuilder(template);
    callback(builder);
    return renderForm(builder.build(options));
  }
}
