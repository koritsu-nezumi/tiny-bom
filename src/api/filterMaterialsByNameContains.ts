import { Effect, Schema } from "effect";
import type { MaterialName } from "../schemas/MaterialName";
import { SqlClient } from "effect/sql";
import { HumanMaterialEntry, PgMaterialEntry } from "../schemas/MaterialEntry";

export const filterMaterialsByNameContains = Effect.fn(function* (
  name: MaterialName,
) {
  const sql = yield* SqlClient.SqlClient;
  const pgMaterials = (yield* sql`
    SELECT *
    FROM "MATERIAL"
    WHERE "name" LIKE '%${name}%';
  `.pipe(Effect.orDie)) as PgMaterialEntry[];
  const materials = Schema.decodeSync(Schema.Array(PgMaterialEntry))(
    pgMaterials,
  );
  const humanMaterials = Schema.encodeSync(Schema.Array(HumanMaterialEntry))(
    materials,
  );
  return humanMaterials;
});
