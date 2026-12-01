import { Schema } from "effect";
import { BinId } from "./BinId";
import { MaterialType } from "./MaterialType";
import { Decimal } from "./Decimal";
import { MaterialName } from "./MaterialName";
import { Timestamptz } from "./Timestamptz";

export type ComponentView = typeof ComponentView.Type;
export const ComponentView = Schema.Struct({
  id: BinId,
  compositeId: BinId,
  componentId: BinId,
  type: MaterialType,
  name: MaterialName,
  unitaryCost: Decimal,
  amount: Decimal,
  input: Decimal,
  createdAt: Timestamptz,
  updatedAt: Schema.Option(Timestamptz),
});
