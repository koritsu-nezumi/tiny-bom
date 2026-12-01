import { ATOM_RUNTIME } from "../constants/ATOM_RUTIME";
import { listAllMaterials } from "../api/listAllMaterials";

export const allMaterialsAtom = ATOM_RUNTIME.atom(() => listAllMaterials);
