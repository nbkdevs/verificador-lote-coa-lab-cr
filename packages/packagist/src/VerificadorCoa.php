<?php
declare(strict_types=1);
namespace PeptidesCr\VerificadorCoa;

/**
 * Validador de registros COA de laboratorio (HPLC y MS).
 * Solo para uso en laboratorio e investigación. No es consejo médico.
 */
final class VerificadorCoa
{
    public static function evaluar(
        float $purezaHplcPct, float $masaTeoricaDa, float $masaObservadaDa,
        float $masaBrutaMg = 5.0, float $contenidoNetoPct = 85.0,
        float $umbralPurezaPct = 98.0, float $toleranciaDa = 1.0
    ): array {
        if ($masaTeoricaDa <= 0 || $masaBrutaMg <= 0) {
            throw new \InvalidArgumentException('masaTeoricaDa y masaBrutaMg deben ser positivos.');
        }
        $deltaDa = round(abs($masaObservadaDa - $masaTeoricaDa), 4);
        $errorPpm = round(($deltaDa / $masaTeoricaDa) * 1000000.0, 2);
        $masaNeta = round($masaBrutaMg * ($contenidoNetoPct / 100.0) * ($purezaHplcPct / 100.0), 4);
        $okPureza = $purezaHplcPct >= $umbralPurezaPct;
        $okMs = $deltaDa <= $toleranciaDa;
        $obs = [];
        if (!$okPureza) $obs[] = "Pureza HPLC bajo umbral.";
        if (!$okMs) $obs[] = "Desviación MS supera tolerancia.";
        $grado = $purezaHplcPct >= 98.0 ? 'Alta pureza (>=98%)' : ($purezaHplcPct >= 95.0 ? 'Estándar (>=95%)' : 'Bajo umbral');
        return ['aprobado' => $okPureza && $okMs, 'grado' => $grado, 'delta_da' => $deltaDa, 'error_ppm' => $errorPpm, 'masa_neta_mg' => $masaNeta, 'observaciones' => $obs];
    }
}
