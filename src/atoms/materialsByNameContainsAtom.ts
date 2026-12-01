import { Atom } from "effect/reactivity";
import type { MaterialName } from "../schemas/MaterialName";
import { ATOM_RUNTIME } from "../constants/ATOM_RUTIME";
import { filterMaterialsByNameContains } from "../api/filterMaterialsByNameContains";

export const materialsByNameContainsAtom = Atom.family((name: MaterialName) =>
  ATOM_RUNTIME.atom(filterMaterialsByNameContains(name)),
);
