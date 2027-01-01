import assert from "node:assert/strict";
import { evaluarCoa } from "./core.js";
assert.equal(evaluarCoa({ purezaHplcPct: 99.1, masaTeoricaDa: 1419.53, masaObservadaDa: 1419.60 }).aprobado, true);
console.log("Docker COA tests OK");
