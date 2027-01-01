# Verificador de Lote y Pureza COA (Docker)

Contenedor ligero en Node.js con interfaz web en español y API JSON para validar registros de Certificado de Análisis (COA) de laboratorio: pureza HPLC, tolerancia de espectrometría de masas (Da / ppm) y masa neta corregida.

> **Aviso:** Solo para uso en laboratorio e investigación. No es consejo médico.

## Uso rápido

```bash
docker run --rm -p 8080:8080 iamnazzal/verificador-lote-coa-lab-cr:latest
```

- Interfaz web: `http://localhost:8080/`
- Estado del servicio: `GET /api/salud`
- Validación JSON: `POST /api/validar`

## Enlaces

- [péptidos de cobre para investigación en Costa Rica](https://peptides.co.cr/peptide-category/copper-dermatological-peptides/)
- [Código fuente en GitHub](https://github.com/nbkdevs/verificador-lote-coa-lab-cr)
