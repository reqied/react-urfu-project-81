export class Tag {
  private static readonly noPairedTags = ["br", "img", "input", "hr", "meta", "link"];
  constructor(
    private readonly name: string,
    private readonly attributes: Record<string, string | number> = {},
    private readonly content: string = "",
  ) {}
  toString() {
    let result = `<${this.name}`;
    result += Object.entries(this.attributes)
      .map(([key, value]) => " " + key + '="' + value + '"')
      .join("");
    result += Tag.noPairedTags.includes(this.name) ? `>` : `>${this.content}</${this.name}>`;
    return result;
  }
}
