import { Schema } from "effect";
import { BinId } from "./BinId";
import { Decimal } from "./Decimal";
import { Timestamptz } from "./Timestamptz";

export type ComponentEntry = typeof ComponentEntry.Type;
export const ComponentEntry = Schema.Struct({
  id: BinId,
  compositeId: BinId,
  componentId: BinId,
  amount: Decimal,
  createdAt: Timestamptz,
  updatedAt: Schema.Option(Timestamptz),
});

export type PgComponentEntry = typeof PgComponentEntry.Type;
export const PgComponentEntry = Schema.Struct({
  id: BinId,
  compositeId: BinId,
  componentId: BinId,
  amount: Decimal,
  createdAt: Timestamptz,
  updatedAt: Schema.Option(Timestamptz),
}).pipe(
  Schema.encodeKeys({
    compositeId: "composite_id",
    componentId: "component_id",
    createdAt: "created_at",
    updatedAt: "updated_at",
  }),
  Schema.decodeTo(ComponentEntry),
);
