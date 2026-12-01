import { Schema } from "effect";
import { MaterialType } from "./MaterialType";
import { MaterialName } from "./MaterialName";
import { Decimal } from "./Decimal";

export type MaterialInsert = typeof MaterialInsert.Type;
export const MaterialInsert = Schema.Struct({
  type: MaterialType,
  name: MaterialName,
  cost: Decimal,
});
