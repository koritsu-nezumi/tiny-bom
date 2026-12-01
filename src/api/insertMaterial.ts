import { Effect, Option, Schema } from "effect";
import { SqlClient } from "effect/sql";
import { getRandomBinId } from "../schemas/BinId";
import { getCurrentTimestamptz } from "../schemas/Timestamptz";
import {
  HumanMaterialEntry,
  MaterialEntry,
  PgMaterialEntry,
} from "../schemas/MaterialEntry";
import type { MaterialInsert } from "../schemas/MaterialInsert";

export const insertMaterial = Effect.fn(function* (
  materialInsert: MaterialInsert,
) {
  const sql = yield* SqlClient.SqlClient;
  const id = getRandomBinId();
  const createdAt = yield* getCurrentTimestamptz;
  const updatedAt = Option.none();
  const materialEntry = MaterialEntry.make({
    id,
    type: materialInsert.type,
    name: materialInsert.name,
    cost: materialInsert.cost,
    createdAt,
    updatedAt,
  });
  const pgliteMaterialEntry = Schema.encodeSync(PgMaterialEntry)(materialEntry);
  const insertResult = yield* sql`
    INSERT INTO "MATERIAL" ${sql.insert(pgliteMaterialEntry)};
  `.pipe(Effect.result);
  if (insertResult._tag === "Failure") {
    return yield* Effect.die(insertResult.failure);
  }
  const humanMaterialEntry =
    Schema.encodeSync(HumanMaterialEntry)(materialEntry);
  return humanMaterialEntry;
});
