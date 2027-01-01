<?php
require __DIR__ . '/../src/VerificadorCoa.php';
use PeptidesCr\VerificadorCoa\VerificadorCoa;
$r = VerificadorCoa::evaluar(99.1, 1419.53, 1419.60, 5.0, 88.0);
if (!$r['aprobado'] || $r['delta_da'] > 0.1) { fwrite(STDERR, "Fallo\n"); exit(1); }
echo "PHP COA tests OK\n";
