import { Schema } from "effect";

export type MaterialName = typeof MaterialName.Type;
export const MaterialName = Schema.String.pipe(Schema.brand("MaterialName"));
