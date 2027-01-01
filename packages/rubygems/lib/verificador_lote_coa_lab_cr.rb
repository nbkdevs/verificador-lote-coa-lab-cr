# frozen_string_literal: true
# Validador de registros COA de laboratorio (HPLC y MS).
# Solo para uso en laboratorio e investigación. No es consejo médico.
module VerificadorLoteCoaLabCr
  VERSION = "1.0.0"
  def self.evaluar(pureza_hplc_pct:, masa_teorica_da:, masa_observada_da:, masa_bruta_mg: 5.0, contenido_neto_pct: 85.0, umbral_pureza_pct: 98.0, tolerancia_da: 1.0)
    raise ArgumentError, "masa_teorica_da y masa_bruta_mg deben ser positivos" if masa_teorica_da <= 0 || masa_bruta_mg <= 0
    delta_da = (masa_observada_da - masa_teorica_da).abs.round(4)
    error_ppm = ((delta_da / masa_teorica_da) * 1_000_000.0).round(2)
    masa_neta = (masa_bruta_mg * (contenido_neto_pct / 100.0) * (pureza_hplc_pct / 100.0)).round(4)
    ok_pureza = pureza_hplc_pct >= umbral_pureza_pct
    ok_ms = delta_da <= tolerancia_da
    obs = []
    obs << "Pureza HPLC bajo umbral" unless ok_pureza
    obs << "Desviación MS supera tolerancia" unless ok_ms
    grado = pureza_hplc_pct >= 98.0 ? "Alta pureza (>=98%)" : (pureza_hplc_pct >= 95.0 ? "Estándar (>=95%)" : "Bajo umbral")
    { aprobado: ok_pureza && ok_ms, grado: grado, delta_da: delta_da, error_ppm: error_ppm, masa_neta_mg: masa_neta, observaciones: obs }
  end
end
