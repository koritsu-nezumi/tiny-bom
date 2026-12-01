import { useCallback, useMemo, useState } from "react";
import { MaterialType } from "../schemas/MaterialType";
import { MATERIAL_TYPE } from "../constants/MATERIAL_TYPE";
import HorizontalPadding from "../components/HorizontalPadding";
import { insertMaterialMutation } from "../atoms/insertMaterialMutation";
import { useAtomSet } from "@effect/atom-react";
import { MaterialName } from "../schemas/MaterialName";
import { Exit, Schema } from "effect";
import { Decimal } from "../schemas/Decimal";
import { useNavigate } from "react-router";

const AddRawMaterial = function () {
  const navigate = useNavigate();
  const insertMaterial = useAtomSet(insertMaterialMutation, {
    mode: "promiseExit",
  });
  const [nameInput, setNameInput] = useState<string>("");
  const [costInput, setCostInput] = useState<string>("");

  const nameExit = useMemo(() => {
    return Schema.decodeExit(MaterialName)(nameInput);
  }, [nameInput]);

  const costExit = useMemo(() => {
    return Schema.decodeExit(Decimal)(costInput);
  }, [costInput]);

  const isAllGood = Exit.isSuccess(nameExit) && Exit.isSuccess(costExit);

  const handleSubmit = useCallback(async () => {
    if (Exit.isFailure(nameExit)) return;
    if (Exit.isFailure(costExit)) return;
    const insertMaterialExit = await insertMaterial({
      type: MATERIAL_TYPE.SOURCE,
      name: nameExit.value,
      cost: costExit.value,
    });
    if (Exit.isSuccess(insertMaterialExit)) {
      navigate(`/material?id=${insertMaterialExit.value.id}`);
    }
  }, [insertMaterial, nameExit, costExit, navigate]);
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <div className="card bg-base-200 border border-base-300">
          <div className="card-body">
            <p className="card-title">Registrar Materia Prima</p>
            <p>Tip: una materia prima es aquello que compramos ya hecho.</p>
            <label className={"w-full input"}>
              <span className="label">Nombre</span>
              <input
                type="text"
                placeholder="Tortilla 1kg"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
            </label>
            <label className={"w-full input"}>
              <span className="label">Costo</span>
              <input
                type="text"
                placeholder="22"
                value={costInput}
                onChange={(e) => setCostInput(e.target.value)}
              />
            </label>
            <button className="btn btn-primary" disabled={!isAllGood}>
              Guardar
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

const AddCompositeMaterial = function () {
  return (
    <>
      <form>
        <div className="card bg-base-200 border border-base-300">
          <div className="card-body">
            <p className="card-title">Registrar Compuesto</p>
            <p>
              Tip: un compuesto es aquello que manufacturo a partir de materias
              primas y/o compuestos, a estas "partes" las llamo componentes.
            </p>
            <p>
              Nota: para facilitarme el uso de esta app los componentes los
              agrego por separado.
            </p>
            <label className="w-full input">
              <span className="label">Nombre</span>
              <input type="text" placeholder="Tortilla 1pz" />
            </label>
            <button className="btn btn-primary">Guardar</button>
          </div>
        </div>
      </form>
    </>
  );
};

export default function AddMaterial() {
  const [materialType, setMaterialType] = useState<MaterialType>(
    MATERIAL_TYPE.SOURCE,
  );
  return (
    <>
      <HorizontalPadding>
        <div className="flex flex-col gap-6">
          <p className="text-2xl">Agregar Material</p>
          <div className="flex flex-col gap-1">
            <p>Tipo de Material:</p>
            <div className="flex gap-3 flex-wrap">
              <label className="flex gap-1 items-center">
                <input
                  type="radio"
                  name="type"
                  className="radio radio-sm"
                  value={MATERIAL_TYPE.SOURCE}
                  checked={materialType === MATERIAL_TYPE.SOURCE}
                  onChange={(e) =>
                    setMaterialType(parseInt(e.target.value) as MaterialType)
                  }
                />
                <span>Materia Prima</span>
              </label>
              <label className="flex gap-1 items-center">
                <input
                  type="radio"
                  name="type"
                  className="radio radio-sm"
                  value={MATERIAL_TYPE.COMPOSITE}
                  checked={materialType === MATERIAL_TYPE.COMPOSITE}
                  onChange={(e) =>
                    setMaterialType(parseInt(e.target.value) as MaterialType)
                  }
                />
                <span>Compuesto</span>
              </label>
            </div>
          </div>
          {materialType === MATERIAL_TYPE.SOURCE ? (
            <AddRawMaterial />
          ) : (
            <AddCompositeMaterial />
          )}
        </div>
      </HorizontalPadding>
    </>
  );
}
