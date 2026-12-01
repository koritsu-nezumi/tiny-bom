import { Schema } from "effect";
import { BinId, HumanBinId, PgBinId } from "./BinId";
import { MaterialType } from "./MaterialType";
import { MaterialName } from "./MaterialName";
import { Decimal } from "./Decimal";
import { Timestamptz } from "./Timestamptz";

export type MaterialEntry = typeof MaterialEntry.Type;
export const MaterialEntry = Schema.Struct({
  id: BinId,
  type: MaterialType,
  name: MaterialName,
  cost: Decimal,
  createdAt: Timestamptz,
  updatedAt: Schema.Option(Timestamptz),
});

export type PgMaterialEntry = typeof PgMaterialEntry.Encoded;
export const PgMaterialEntry = Schema.Struct({
  id: PgBinId,
  type: MaterialType,
  name: MaterialName,
  cost: Decimal,
  createdAt: Timestamptz,
  updatedAt: Schema.OptionFromNullOr(Timestamptz),
}).pipe(
  Schema.encodeKeys({ createdAt: "created_at", updatedAt: "updated_at" }),
  Schema.decodeTo(MaterialEntry),
);

export type HumanMaterialEntry = typeof HumanMaterialEntry.Encoded;
export const HumanMaterialEntry = Schema.Struct({
  id: HumanBinId,
  type: MaterialType,
  name: MaterialName,
  cost: Decimal,
  createdAt: Timestamptz,
  updatedAt: Schema.OptionFromNullOr(Timestamptz),
}).pipe(Schema.decodeTo(MaterialEntry));
