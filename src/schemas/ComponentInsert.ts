import { Schema } from "effect";
import { BinId } from "./BinId";
import { Decimal } from "./Decimal";

export type ComponentInsert = typeof ComponentInsert.Type;
export const ComponentInsert = Schema.Struct({
  compositeId: BinId,
  componentId: BinId,
  amount: Decimal,
});
