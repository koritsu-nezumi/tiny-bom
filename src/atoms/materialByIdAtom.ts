import { ATOM_RUNTIME } from "../constants/ATOM_RUTIME";
import { Atom } from "effect/reactivity";
import { findMaterialById } from "../api/findMaterialById";
import type { BinId } from "../schemas/BinId";

export const materialByIdAtom = Atom.family((id: BinId) =>
  ATOM_RUNTIME.atom(findMaterialById(id)),
);
