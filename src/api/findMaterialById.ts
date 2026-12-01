import { Effect, Schema } from "effect";
import { SqlClient } from "effect/sql";
import { BinId, PgBinId } from "../schemas/BinId";
import { PgMaterialEntry } from "../schemas/MaterialEntry";

export const findMaterialById = Effect.fn(function* (id: BinId) {
  yield* Effect.logDebug("findMaterialById is running...");
  const sql = yield* SqlClient.SqlClient;
  const idPglite = Schema.encodeSync(PgBinId)(id);
  const selectResult = yield* sql`
    SELECT * FROM "MATERIAL"
    WHERE "id" = ${idPglite}
    LIMIT 1;
  `.pipe(Effect.orDie);
  if (selectResult.length !== 1) {
    throw new Error("MATERIAL NOT FOUND");
  }
  const entry = Schema.decodeUnknownSync(PgMaterialEntry)(selectResult[0]);
  return entry;
});
