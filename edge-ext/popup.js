import { evaluarCoa } from "./engine.js";
function render() {
  try {
    const r = evaluarCoa({
      purezaHplcPct: Number(document.getElementById("p").value),
      umbralPurezaPct: Number(document.getElementById("u").value),
      masaTeoricaDa: Number(document.getElementById("mt").value),
      masaObservadaDa: Number(document.getElementById("mo").value),
      masaBrutaMg: Number(document.getElementById("mb").value),
      contenidoNetoPct: Number(document.getElementById("cn").value),
    });
    document.getElementById("res").innerHTML =
      "<strong>Estado:</strong> " + (r.aprobado ? "Aprobado" : "Observado") + " (" + r.grado + ")<br>" +
      "<strong>Delta MS:</strong> " + r.deltaDa + " Da (" + r.errorPpm + " ppm)<br>" +
      "<strong>Masa neta:</strong> " + r.masaNetaMg + " mg";
  } catch (e) { document.getElementById("res").textContent = e.message; }
}
["p","u","mt","mo","mb","cn"].forEach(id => document.getElementById(id).addEventListener("input", render));
render();
