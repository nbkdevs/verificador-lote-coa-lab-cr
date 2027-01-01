Gem::Specification.new do |s|
  s.name        = "verificador_lote_coa_lab_cr"
  s.version     = "1.0.0"
  s.summary     = "Validador de registros COA de laboratorio (pureza HPLC y tolerancia MS) en español."
  s.description = "Evalúa certificados de análisis de laboratorio verificando pureza HPLC, desviación de masa observada frente a teórica y masa neta corregida. Solo para uso en laboratorio e investigación."
  s.authors     = ["Peptides Costa Rica"]
  s.files       = ["lib/verificador_lote_coa_lab_cr.rb", "README.md", "LICENSE"]
  s.homepage    = "https://peptides.co.cr/peptide-category/copper-dermatological-peptides/"
  s.license     = "MIT"
  s.required_ruby_version = ">= 3.0"
  s.metadata    = {
    "homepage_uri" => "https://peptides.co.cr/peptide-category/copper-dermatological-peptides/",
    "source_code_uri" => "https://github.com/nbkdevs/verificador-lote-coa-lab-cr"
  }
end
