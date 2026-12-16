import { Tag } from "./Tag";

interface AttributeOptions {
  url?: string;
}

class HexletCode {
  public static formFor(
    _template: Record<string, string>,
    attributes: AttributeOptions,
    _callback: () => void,
  ) {
    return new Tag("form", { action: attributes.url ?? "#", method: "post" }).toString();
  }
}

export default HexletCode;
