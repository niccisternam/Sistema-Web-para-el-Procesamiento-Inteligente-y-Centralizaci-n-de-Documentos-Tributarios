-- Indicadores de logro del proyecto (ejecutar en el SQL Editor de Supabase).
-- Referenciado en el Plan de Pruebas (Fase 3): Estrategias y Condiciones de término.
-- Muestra recomendada: 30 a 50 PDF de Documentos/documentos_prueba, revisados con cuidado contra el PDF.

-- 1. Precisión de extracción en campos clave (meta: >= 90 % global).
-- La revisión humana confirmada es el valor correcto; un campo no corregido es un acierto de la IA.
-- La fila con campo NULL es la precisión global.
SELECT campo,
       count(*)                          AS n,
       round(100.0 * avg(ok::int), 1)    AS precision_pct
FROM revision_documento r
JOIN resultado_extraccion e ON e.id_resultado = r.id_resultado
CROSS JOIN LATERAL (VALUES
  ('tipo_documento', e.tipo_documento IS NOT DISTINCT FROM r.tipo_documento),
  ('folio',          e.folio          IS NOT DISTINCT FROM r.folio),
  ('fecha_emision',  e.fecha_emision  IS NOT DISTINCT FROM r.fecha_emision),
  ('emisor_rut',   regexp_replace(upper(e.emisor_rut),   '[^0-9K]', '', 'g')
     IS NOT DISTINCT FROM regexp_replace(upper(r.emisor_rut),   '[^0-9K]', '', 'g')),
  ('receptor_rut', regexp_replace(upper(e.receptor_rut), '[^0-9K]', '', 'g')
     IS NOT DISTINCT FROM regexp_replace(upper(r.receptor_rut), '[^0-9K]', '', 'g')),
  ('neto',  e.neto  IS NOT DISTINCT FROM r.neto),
  ('iva',   e.iva   IS NOT DISTINCT FROM r.iva),
  ('total', e.total IS NOT DISTINCT FROM r.total)
) AS c(campo, ok)
WHERE r.estado = 'CONFIRMADA'
GROUP BY ROLLUP (campo)
ORDER BY campo NULLS LAST;

-- 2. Tiempo de extracción por documento (meta: <= 20 s promedio).
-- Solo intentos exitosos con fin_at (registrado desde el cambio en document-processor.service.ts).
SELECT count(*) AS documentos,
       round(avg(extract(epoch FROM fin_at - inicio_at))::numeric, 1) AS seg_promedio,
       round(100.0 * avg((fin_at - inicio_at <= interval '20 seconds')::int), 1) AS pct_bajo_20s
FROM intento_procesamiento
WHERE fin_at IS NOT NULL AND error_codigo IS NULL;
