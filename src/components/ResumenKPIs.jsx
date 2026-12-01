// ============================================================================
// Ticket 09 — Componente reutilizable de cuadro de mando (KPIs)
// ----------------------------------------------------------------------------
// Recibe la lista de alumnos por PROPS y calcula sus indicadores en cada
// render. No guarda nada en estado propio: si el padre le pasa otra lista
// (alta nueva, filtro, búsqueda), los KPIs se recalculan solos.
// ============================================================================

const NOTA_APROBADO = 5;

function TarjetaKPI({ titulo, valor, detalle }) {
  return (
    <div className="kpi">
      <span className="kpi-titulo">{titulo}</span>
      <strong className="kpi-valor">{valor}</strong>
      {detalle && <span className="kpi-detalle">{detalle}</span>}
    </div>
  );
}

export default function ResumenKPIs({ alumnos = [] }) {
  const total = alumnos.length;
  const aprobados = alumnos.filter((a) => a.nota >= NOTA_APROBADO).length;
  const media = total > 0 ? alumnos.reduce((suma, a) => suma + a.nota, 0) / total : 0;
  const porcentajeAprobados = total > 0 ? (aprobados / total) * 100 : 0;

  return (
    <section className="kpis" aria-label="Resumen de indicadores del grupo">
      <TarjetaKPI titulo="Total de alumnos" valor={total} detalle="en la vista actual" />
      <TarjetaKPI
        titulo="Nota media del grupo"
        valor={total > 0 ? media.toFixed(2) : '—'}
        detalle="sobre 10"
      />
      <TarjetaKPI
        titulo="Porcentaje de aprobados"
        valor={`${porcentajeAprobados.toFixed(0)} %`}
        detalle={`${aprobados} de ${total} con nota ≥ ${NOTA_APROBADO}`}
      />
    </section>
  );
}
