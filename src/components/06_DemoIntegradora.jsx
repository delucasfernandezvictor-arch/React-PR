import { useEffect, useState } from 'react';
import ResumenKPIs from './ResumenKPIs.jsx';

// ============================================================================
// [CLAVE EXPOSICIÓN 6] DEMO INTEGRADORA DE TODAS LAS CARACTERÍSTICAS DE JSX
// ----------------------------------------------------------------------------
// Este componente reúne en un caso real de aula:
// - Fragmentos (<>...</>) y atributos camelCase (className, onClick, onChange)
// - Expresiones JS { } y estilos en línea dinámicos style={{ }}
// - Renderizado condicional (ternario + && booleano seguro)
// - Listas con .map() y key única estable
// - Comunicación mediante props y composición de componentes
// ============================================================================

// Ticket 08: estos son los datos INICIALES; la lista viva está en el estado `expedientes`.
const EXPEDIENTES_INICIALES = [
  { id: 101, nombre: 'Lucía Serrano', nota: 8.7, modulos: ['DI', 'PSP', 'AD'] },
  { id: 102, nombre: 'Marcos Vega', nota: 4.3, modulos: ['DI', 'SGE'] },
  { id: 103, nombre: 'Sofía Navarro', nota: 9.5, modulos: ['DI', 'PSP', 'AD', 'PMDM'] }
];

// Ticket 07: criterios de ordenación. Cada uno es una función comparadora para .sort().
const ORDENACIONES = {
  'nota-desc': { etiqueta: 'Nota (mayor a menor)', comparar: (a, b) => b.nota - a.nota },
  'nota-asc': { etiqueta: 'Nota (menor a mayor)', comparar: (a, b) => a.nota - b.nota },
  'nombre-asc': {
    etiqueta: 'Nombre (A–Z)',
    comparar: (a, b) => a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' })
  }
};

function TarjetaExpediente({ alumno, seleccionado, onSeleccionar }) {
  const aprobado = alumno.nota >= 5;

  return (
    <article
      className="box"
      style={{
        borderColor: seleccionado ? 'var(--primary)' : 'var(--border)',
        borderWidth: seleccionado ? '2px' : '1px'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{alumno.nombre}</h3>
        <span className={`badge ${aprobado ? 'badge-ok' : 'badge-fail'}`}>
          {aprobado ? `Aprobado (${alumno.nota})` : `Pendiente (${alumno.nota})`}
        </span>
      </div>

      {alumno.modulos.length > 0 && (
        <div className="btn-row" style={{ marginTop: '0.6rem' }}>
          {alumno.modulos.map((mod) => (
            <span key={`${alumno.id}-${mod}`} className="code-inline">
              {mod}
            </span>
          ))}
        </div>
      )}

      <div className="btn-row">
        <button type="button" className="btn" onClick={() => onSeleccionar(alumno)}>
          {seleccionado ? 'Expediente seleccionado' : 'Seleccionar expediente'}
        </button>
      </div>
    </article>
  );
}

// Ticket 10: clave única de la aplicación en localStorage.
const CLAVE_STORAGE = 'm10-expedientes';

// Comprueba que lo leído tiene la forma esperada; si alguien edita a mano el
// localStorage con datos corruptos, volvemos a los datos iniciales.
const esExpedienteValido = (e) =>
  e &&
  (typeof e.id === 'string' || typeof e.id === 'number') &&
  typeof e.nombre === 'string' &&
  typeof e.nota === 'number' &&
  Array.isArray(e.modulos);

// Ticket 10: inicializador perezoso de useState. Solo se ejecuta en el primer render.
function cargarExpedientes() {
  try {
    const guardado = localStorage.getItem(CLAVE_STORAGE);
    if (!guardado) return EXPEDIENTES_INICIALES;
    const datos = JSON.parse(guardado);
    return Array.isArray(datos) && datos.every(esExpedienteValido) ? datos : EXPEDIENTES_INICIALES;
  } catch {
    return EXPEDIENTES_INICIALES;
  }
}

const FORMULARIO_VACIO = { nombre: '', nota: '', modulos: '' };

// Ticket 08: valida el formulario y devuelve un objeto { campo: mensaje } con los errores.
function validarFormulario({ nombre, nota }) {
  const errores = {};
  if (!nombre.trim()) errores.nombre = 'El nombre completo es obligatorio.';
  const valorNota = Number(nota);
  if (nota === '' || Number.isNaN(valorNota) || valorNota < 0 || valorNota > 10) {
    errores.nota = 'La nota debe ser un número entre 0 y 10.';
  }
  return errores;
}

// Ticket 08: id único sin depender del índice del array.
const generarId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `exp-${Date.now()}`;

export default function DemoIntegradora() {
  // Ticket 08: el array constante pasa a ser estado gestionado con useState.
  // Ticket 10: se pasa la FUNCIÓN (sin paréntesis) para que React solo lea localStorage una vez.
  const [expedientes, setExpedientes] = useState(cargarExpedientes);
  const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
  const [errores, setErrores] = useState({});
  const [soloAprobados, setSoloAprobados] = useState(false);
  const [seleccionado, setSeleccionado] = useState(null);
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('nota-desc');

  // Ticket 07: filtros combinables (solo aprobados + texto) y ordenación.
  // Copiamos con [...] antes de .sort() porque sort() muta el array original.
  const termino = busqueda.trim().toLocaleLowerCase('es');
  // Ticket 10: guardado automático cada vez que cambia la lista.
  // Si la lista es exactamente la inicial (misma referencia) no escribimos nada:
  // así "Restablecer" deja la clave realmente borrada.
  useEffect(() => {
    try {
      if (expedientes === EXPEDIENTES_INICIALES) {
        localStorage.removeItem(CLAVE_STORAGE);
      } else {
        localStorage.setItem(CLAVE_STORAGE, JSON.stringify(expedientes));
      }
    } catch {
      // Almacenamiento no disponible o lleno: la app sigue funcionando en memoria.
    }
  }, [expedientes]);

  // Ticket 10: borra la clave y recupera los 3 expedientes originales.
  const restablecerDatos = () => {
    try {
      localStorage.removeItem(CLAVE_STORAGE);
    } catch {
      // Ignorado: no hay nada que borrar.
    }
    setExpedientes(EXPEDIENTES_INICIALES);
    setSeleccionado(null);
  };

  // Un único manejador para todos los campos gracias al atributo `name`.
  const actualizarCampo = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({ ...prev, [name]: value }));
    setErrores((prev) => ({ ...prev, [name]: undefined }));
  };

  const darDeAlta = (e) => {
    e.preventDefault();
    const nuevosErrores = validarFormulario(formulario);
    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    const nuevo = {
      id: generarId(),
      nombre: formulario.nombre.trim(),
      nota: Math.round(Number(formulario.nota) * 100) / 100,
      // "DI, psp ,AD" -> ['DI', 'PSP', 'AD'] sin vacíos ni duplicados
      modulos: [
        ...new Set(
          formulario.modulos
            .split(',')
            .map((m) => m.trim().toUpperCase())
            .filter(Boolean)
        )
      ]
    };

    setExpedientes((prev) => [...prev, nuevo]);
    setFormulario(FORMULARIO_VACIO);
    setErrores({});
  };

  const listaFiltrada = [...expedientes]
    .filter((a) => !soloAprobados || a.nota >= 5)
    .filter((a) => a.nombre.toLocaleLowerCase('es').includes(termino))
    .sort(ORDENACIONES[orden].comparar);

  return (
    <>
      <section className="card">
        <h2>6. Ejemplo Integrador: Panel de Expedientes DAM2</h2>
        <p className="subtitle">
          Composición de componentes reutilizables aplicando todas las reglas de JSX.
        </p>

        <div className="btn-row" style={{ marginBottom: '1rem', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setSoloAprobados((prev) => !prev)}
          >
            {soloAprobados ? 'Mostrar todos los alumnos' : 'Filtrar solo aprobados (>= 5)'}
          </button>

          <button type="button" className="btn btn-danger" onClick={restablecerDatos}>
            Restablecer datos iniciales
          </button>

          {seleccionado && (
            <span className="pill">
              Seleccionado: {seleccionado.nombre} (ID #{seleccionado.id})
            </span>
          )}
        </div>

        {/* Ticket 08: formulario controlado de alta */}
        <form className="box form-alta" onSubmit={darDeAlta} noValidate>
          <h3 style={{ marginTop: 0 }}>Alta de nuevo expediente</h3>
          <div className="form-fila">
            <div>
              <label htmlFor="alta-nombre">Nombre completo *</label>
              <input
                id="alta-nombre"
                name="nombre"
                type="text"
                className={`input ${errores.nombre ? 'input-error' : ''}`}
                placeholder="Ej.: Elena Martínez"
                value={formulario.nombre}
                onChange={actualizarCampo}
                required
                aria-invalid={Boolean(errores.nombre)}
                aria-describedby="alta-nombre-error"
              />
              <div id="alta-nombre-error">
                {errores.nombre && <p role="alert" className="mensaje-error">{errores.nombre}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="alta-nota">Nota (0–10) *</label>
              <input
                id="alta-nota"
                name="nota"
                type="number"
                min={0}
                max={10}
                step="0.1"
                className={`input ${errores.nota ? 'input-error' : ''}`}
                placeholder="Ej.: 7.5"
                value={formulario.nota}
                onChange={actualizarCampo}
                required
                aria-invalid={Boolean(errores.nota)}
                aria-describedby="alta-nota-error"
              />
              <div id="alta-nota-error">
                {errores.nota && <p role="alert" className="mensaje-error">{errores.nota}</p>}
              </div>
            </div>
            <div>
              <label htmlFor="alta-modulos">Módulos (separados por comas)</label>
              <input
                id="alta-modulos"
                name="modulos"
                type="text"
                className="input"
                placeholder="Ej.: DI, PSP, AD"
                value={formulario.modulos}
                onChange={actualizarCampo}
              />
            </div>
          </div>
          <div className="btn-row">
            <button type="submit" className="btn">Dar de alta</button>
          </div>
        </form>

        {/* Ticket 07: buscador + ordenación */}
        <div className="form-fila" style={{ marginBottom: '1rem' }}>
          <div>
            <label htmlFor="buscar-expediente">Buscar alumno por nombre:</label>
            <input
              id="buscar-expediente"
              type="search"
              className="input"
              placeholder="Ej.: Lucía"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="ordenar-expedientes">Ordenar por:</label>
            <select
              id="ordenar-expedientes"
              className="input"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
            >
              {Object.entries(ORDENACIONES).map(([valor, { etiqueta }]) => (
                <option key={valor} value={valor}>
                  {etiqueta}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Ticket 09: KPIs calculados sobre la lista ACTUAL (con filtros aplicados) */}
        <ResumenKPIs alumnos={listaFiltrada} />

        {listaFiltrada.length === 0 && (
          <p className="estado-vacio" role="status">
            No se encontraron expedientes con esos criterios
          </p>
        )}

        <div className="grid-2">
          {listaFiltrada.map((alumno) => (
            <TarjetaExpediente
              key={alumno.id}
              alumno={alumno}
              seleccionado={seleccionado?.id === alumno.id}
              onSeleccionar={setSeleccionado}
            />
          ))}
        </div>

        <p className="file-hint">
          Archivo para mostrar en VS Code: <code className="code-inline">src/components/06_DemoIntegradora.jsx</code>
        </p>
      </section>
    </>
  );
}
