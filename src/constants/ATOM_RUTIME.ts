import { PgliteClient, PgliteMigrator } from "@effect/sql-pglite";
import { Layer } from "effect";
import { Atom } from "effect/reactivity";
import M00001_INITIAL_SETUP from "../migrations/0001_INITIAL_SETUP";

export const ATOM_RUNTIME = Atom.runtime(
  Layer.provideMerge(
    PgliteMigrator.layer({
      loader: PgliteMigrator.fromRecord({
        "00001_INITIAL_SETUP": M00001_INITIAL_SETUP,
      }),
    }),
    PgliteClient.layer({ dataDir: "idb://tiny-bom" }),
  ),
);
