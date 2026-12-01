import { Effect, Schema } from "effect";
import type { MaterialName } from "../schemas/MaterialName";
import { SqlClient } from "effect/sql";
import { HumanMaterialEntry, PgMaterialEntry } from "../schemas/MaterialEntry";

// Escapes LIKE wildcards so user input is matched literally.
const escapeLikePattern = (value: string) =>
  value.replace(/[\\%_]/g, (char) => `\\${char}`);

export const filterMaterialsByNameContains = Effect.fn(function* (
  name: MaterialName,
) {
  const sql = yield* SqlClient.SqlClient;
  // The whole pattern must be a single bound parameter. Placing `${name}`
  // inside a quoted SQL literal would leave it as plain text, not a parameter.
  const pattern = `%${escapeLikePattern(name)}%`;
  const pgMaterials = (yield* sql`
    SELECT *
    FROM "MATERIAL"
    WHERE "name" ILIKE ${pattern};
  `.pipe(Effect.orDie)) as PgMaterialEntry[];
  const materials = Schema.decodeSync(Schema.Array(PgMaterialEntry))(
    pgMaterials,
  );
  const humanMaterials = Schema.encodeSync(Schema.Array(HumanMaterialEntry))(
    materials,
  );
  return humanMaterials;
});
