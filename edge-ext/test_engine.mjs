import assert from "node:assert/strict";
import { evaluarCoa } from "./engine.js";
assert.equal(evaluarCoa({ purezaHplcPct: 99.0, masaTeoricaDa: 1000, masaObservadaDa: 1000.2 }).aprobado, true);
console.log("Edge ext tests OK");
