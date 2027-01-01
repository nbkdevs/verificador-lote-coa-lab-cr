/**
 * Motor de validación de registros COA (HPLC / MS).
 * Solo para uso en laboratorio e investigación. No es consejo médico.
 */
export function evaluarCoa({
  purezaHplcPct = 99.0,
  masaTeoricaDa = 1419.53,
  masaObservadaDa = 1419.60,
  masaBrutaMg = 5.0,
  contenidoNetoPct = 85.0,
  umbralPurezaPct = 98.0,
  toleranciaDa = 1.0,
} = {}) {
  if (!(masaTeoricaDa > 0 && masaBrutaMg > 0)) {
    throw new RangeError("masaTeoricaDa y masaBrutaMg deben ser positivos.");
  }
  const deltaDa = Math.round(Math.abs(masaObservadaDa - masaTeoricaDa) * 10000) / 10000;
  const errorPpm = Math.round((deltaDa / masaTeoricaDa) * 1e6 * 100) / 100;
  const masaNetaMg = Math.round(masaBrutaMg * (contenidoNetoPct / 100) * (purezaHplcPct / 100) * 10000) / 10000;
  const observaciones = [];
  const okPureza = purezaHplcPct >= umbralPurezaPct;
  const okMs = deltaDa <= toleranciaDa;
  if (!okPureza) observaciones.push("Pureza HPLC (" + purezaHplcPct + "%) menor al umbral (" + umbralPurezaPct + "%).");
  if (!okMs) observaciones.push("Desviación MS (" + deltaDa + " Da) excede tolerancia (" + toleranciaDa + " Da).");
  const grado = purezaHplcPct >= 98 ? "Alta pureza (>=98%)" : purezaHplcPct >= 95 ? "Estándar (>=95%)" : "Bajo umbral";
  return { aprobado: okPureza && okMs, grado, deltaDa, errorPpm, masaNetaMg, observaciones };
}
