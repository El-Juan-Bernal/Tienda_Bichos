import type { LeadTimeDia } from '../../types/reporte';
import { etiquetaDia, formatoDuracion } from '../../utils/formatoReportes';

export default function GraficoLeadTime({ datos }: Readonly<{ datos: LeadTimeDia[] }>) {
  if (datos.length === 0) {
    return <p className="rep-vacio">Sin entregas en este rango.</p>;
  }

  const ordenado = [...datos].sort((a, b) => a.dia.localeCompare(b.dia));
  const maximo = Math.max(1, ...ordenado.map((d) => d.segundosPromedio));

  return (
    <div className="rep-barras-v">
      {ordenado.map((d) => (
        <div
          key={d.dia}
          className="rep-barra-v"
          title={`${etiquetaDia(d.dia)}: ${formatoDuracion(d.segundosPromedio)} en promedio (${d.pedidos} entregado(s))`}
        >
          <span className="rep-barra-v-valor">{formatoDuracion(d.segundosPromedio)}</span>
          <div className="rep-barra-v-pista">
            <div
              className="rep-barra-v-relleno"
              style={{ height: `${(d.segundosPromedio / maximo) * 100}%`, background: 'var(--cafe-claro)' }}
            />
          </div>
          <span className="rep-barra-v-etiqueta">{etiquetaDia(d.dia)}</span>
          <span className="rep-barra-v-etiqueta">
            {d.pedidos} {d.pedidos === 1 ? 'entregado' : 'entregados'}
          </span>
        </div>
      ))}
    </div>
  );
}

