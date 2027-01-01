require_relative "../lib/verificador_lote_coa_lab_cr"
r = VerificadorLoteCoaLabCr.evaluar(pureza_hplc_pct: 99.2, masa_teorica_da: 1419.53, masa_observada_da: 1419.60)
raise "Fallo" unless r[:aprobado]
puts "RubyGems COA tests OK"
