export type OGSchemaTypeElementBase = {
  type: string;
  label: string;
  key: string;
  placeholder: string;
};

export type OGSchemaTypeElementInput = OGSchemaTypeElementBase & {
  type: "input";
};

export type OGSchemaTypeElementInputMultiple = OGSchemaTypeElementBase & {
  type: "input-multiple";
};

export type OGSchemaTypeElementSelect = OGSchemaTypeElementBase & {
  type: "select";
  options: Array<
    | string
    | {
        label: string;
        value?: string | number;
        type?: string;
        key?: string;
        children?: Array<{ label: string; value: string | number }>;
      }
  >;
};

export type OGSchemaTypeElement =
  | OGSchemaTypeElementInput
  | OGSchemaTypeElementSelect
  | OGSchemaTypeElementInputMultiple;

export type OGSchemaType = {
  name: string;
  elements: OGSchemaTypeElement[];
};
