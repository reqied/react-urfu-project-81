import { Tag } from "./Tag.js";
import { FormBuilder } from "./FormBuilder.js";

interface AttributeOptions {
  url?: string;
  method?: string;
}

class HexletCode {
  public static formFor(
    template: Record<string, string>,
    attributes: AttributeOptions,
    callback: (form: FormBuilder) => void,
  ) {
    const builder = new FormBuilder(template);
    callback(builder);
    return new Tag(
      "form",
      {
        action: attributes.url ?? "#",
        method: attributes.method ?? "post",
      },
      builder.toString(),
    ).toString();
  }
}

export default HexletCode;
