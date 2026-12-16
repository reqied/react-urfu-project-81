export type Attributes = Readonly<Record<string, string | number>>;
export interface FormOptions {
  url?: string;
  method?: string;
}
export interface InputOptions {
  as?: "input" | "textarea";
  label?: string;
  labelHtml?: Attributes;
  [key: string]: string | number | Attributes | undefined;
}

export type Field =
  | Readonly<{
      type: "text" | "textarea";
      name: string;
      value: string;
      label: string;
      labelHtml: Attributes;
      attributes: Attributes;
    }>
  | Readonly<{ type: "submit"; value: string }>;

export interface Form {
  readonly action: string;
  readonly method: string;
  readonly fields: readonly Field[];
}
