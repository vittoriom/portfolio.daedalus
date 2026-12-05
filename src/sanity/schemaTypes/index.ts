import { type SchemaTypeDefinition } from "sanity";
import { filmType } from "./film";
import { siteSettingsType } from "./siteSettings";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [filmType, siteSettingsType],
};
