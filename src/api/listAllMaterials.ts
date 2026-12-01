import { Effect, Schema } from "effect";
import { SqlClient } from "effect/sql";
import { HumanMaterialEntry, PgMaterialEntry } from "../schemas/MaterialEntry";

export const listAllMaterials = Effect.gen(function* () {
  const sql = yield* SqlClient.SqlClient;
  const pgMaterials = (yield* sql`
    SELECT *
    FROM "MATERIAL";
  `.pipe(Effect.orDie)) as PgMaterialEntry[];
  const materials = Schema.decodeSync(Schema.Array(PgMaterialEntry))(
    pgMaterials,
  );
  const humanMaterials = Schema.encodeSync(Schema.Array(HumanMaterialEntry))(
    materials,
  );
  return humanMaterials;
});
