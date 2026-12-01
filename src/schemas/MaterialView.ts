import { Schema } from "effect";
import { BinId } from "./BinId";
import { MaterialType } from "./MaterialType";
import { MaterialName } from "./MaterialName";
import { Decimal } from "./Decimal";
import { Timestamptz } from "./Timestamptz";

export type MaterialView = typeof MaterialView.Type;
export const MaterialView = Schema.Struct({
  id: BinId,
  type: MaterialType,
  name: MaterialName,
  cost: Decimal,
  createdAt: Timestamptz,
  updatedAt: Schema.Option(Timestamptz),
});
