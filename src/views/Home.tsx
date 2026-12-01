import HorizontalPadding from "../components/HorizontalPadding";
import { useEffect, useMemo, useState } from "react";
import { Exit, Schema } from "effect";
import { MaterialName } from "../schemas/MaterialName";
import { useAtomValue } from "@effect/atom-react";
import { materialsByNameContainsAtom } from "../atoms/materialsByNameContainsAtom";
import { allMaterialsAtom } from "../atoms/allMaterialsAtom";
import type { HumanMaterialEntry } from "../schemas/MaterialEntry";
import { AsyncResult } from "effect/reactivity";

const MaterialsTableRows = ({
  materials,
}: {
  materials: readonly HumanMaterialEntry[];
}) => {
  return materials.map((material) => {
    return (
      <tr key={material.id}>
        <td>{material.name}</td>
        <td>{material.cost}</td>
      </tr>
    );
  });
};

const AllMaterials = () => {
  const allMaterials = useAtomValue(allMaterialsAtom);
  return AsyncResult.builder(allMaterials)
    .onSuccess((materials) => <MaterialsTableRows materials={materials} />)
    .render();
};

const MaterialsByNameContains = ({ name }: { name: MaterialName }) => {
  const materialsByNameContains = useAtomValue(
    materialsByNameContainsAtom(name),
  );
  return AsyncResult.builder(materialsByNameContains)
    .onSuccess((materials) => <MaterialsTableRows materials={materials} />)
    .render();
};

export default function Home() {
  const [nameInput, setNameInput] = useState<string>("");
  const nameExit = useMemo(() => {
    return Schema.decodeUnknownExit(MaterialName)(nameInput);
  }, [nameInput]);

  useEffect(() => {}, [nameExit]);
  return (
    <HorizontalPadding>
      <div className="flex flex-col gap-3">
        <div className="card bg-base-200 border border-base-300">
          <div className="card-body">
            <p className="card-title">Mis Materiales</p>
            <p>
              Tip: puedo tocar las filas para ir a los detalles del material.
            </p>
            <label className="w-full input">
              <span className="label">Busqueda</span>
              <input
                type="text"
                placeholder="Torti..."
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
            </label>
            <table className="table bg-base-100 table-zebra border border-base-300">
              <thead>
                <tr>
                  <th className="w-full">Nombre</th>
                  <th>Costo</th>
                </tr>
              </thead>
              <tbody>
                {Exit.isSuccess(nameExit) ? (
                  <MaterialsByNameContains name={nameExit.value} />
                ) : (
                  <AllMaterials />
                )}
              </tbody>
            </table>
            <button className="btn btn-primary">Agregar Material</button>
          </div>
        </div>
      </div>
    </HorizontalPadding>
  );
}
