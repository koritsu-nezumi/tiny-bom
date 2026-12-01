import "./global.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Route, Routes } from "react-router";
import Home from "./views/Home.tsx";
import { RegistryProvider } from "@effect/atom-react";
import AddComponent from "./views/AddComponent.tsx";
import Material from "./views/Material.tsx";
import AddMaterial from "./views/AddMaterial.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RegistryProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-material" element={<AddMaterial />} />
          <Route path="/add-component" element={<AddComponent />} />
          <Route path="/material" element={<Material />} />
        </Routes>
      </HashRouter>
    </RegistryProvider>
  </StrictMode>,
);
