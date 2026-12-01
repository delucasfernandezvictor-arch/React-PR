import { useState } from 'react';

// ============================================================================
// [CLAVE EXPOSICIÓN 4] RENDERIZADO DE LISTAS CON .map() Y LA PROP `key`
// ----------------------------------------------------------------------------
// 1. En JSX no se usan bucles `for`; se transforman arrays con `.map()`.
// 2. Cada elemento raíz devuelto dentro de `.map()` DEBE llevar una prop `key`
//    única y estable entre renderizados (normalmente un `id` de BD o UUID).
// 3. ¿POR QUÉ NO USAR EL ÍNDICE DEL ARRAY (`index`) COMO `key`?
//    Si reordenas, filtras o eliminas el primer elemento, todos los índices
//    cambian y React confunde el estado interno de cada fila (por ejemplo,
//    el texto escrito en un <input> o un checkbox marcado).
// ============================================================================

const MODULOS_INICIALES = [
  { id: 'di-01', codigo: 'DI', nombre: 'Desarrollo de Interfaces', horas: 120 },
  { id: 'psp-02', codigo: 'PSP', nombre: 'Programación de Servicios y Procesos', horas: 90 },
  { id: 'ad-03', codigo: 'AD', nombre: 'Acceso a Datos', horas: 120 }
];

export default function ListasYKeys() {
  const [modulos, setModulos] = useState(MODULOS_INICIALES);
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [errorAlta, setErrorAlta] = useState('');
  const [busqueda, setBusqueda] = useState('');

  // Ticket 05: normalizamos para comparar sin distinguir mayúsculas ni espacios sobrantes.
  const normalizar = (texto) => texto.trim().toLocaleLowerCase('es');

  const agregarModulo = (e) => {
    e.preventDefault();
    const nombre = nuevoNombre.trim();
    if (!nombre) {
      setErrorAlta('Escribe el nombre del módulo antes de añadirlo.');
      return;
    }

    // Ticket 05: control de duplicados (case-insensitive)
    const duplicado = modulos.find((m) => normalizar(m.nombre) === normalizar(nombre));
    if (duplicado) {
      setErrorAlta(`El módulo "${duplicado.nombre}" ya existe en el catálogo.`);
      return;
    }

    const nuevo = {
      id: `mod-${Date.now()}`, // ID único estable (mejor que usar el índice del array)
      codigo: 'OPT',
      nombre: nuevoNombre.trim(),
      horas: 60
    };
    // Insertamos al principio para demostrar que React conserva la identidad de cada fila
    setModulos([nuevo, ...modulos]);
    setNuevoNombre('');
    setErrorAlta('');
  };

  const eliminarModulo = (idAEliminar) => {
    setModulos((prev) => prev.filter((m) => m.id !== idAEliminar));
  };

  const invertirOrden = () => {
    setModulos((prev) => [...prev].reverse());
  };

  // Ticket 05: lista derivada del estado. Filtra por nombre o por código en tiempo real.
  const termino = normalizar(busqueda);
  const modulosVisibles = termino
    ? modulos.filter(
        (m) => normalizar(m.nombre).includes(termino) || normalizar(m.codigo).includes(termino)
      )
    : modulos;

  return (
    <section className="card">
      <h2>4. Listas Dinámicas con .map() y la prop key</h2>
      <p className="subtitle">
        Cada elemento de la lista utiliza <code className="code-inline">key=&#123;modulo.id&#125;</code> para
        que el algoritmo de reconciliación (Virtual DOM) identifique cambios con precisión.
      </p>

      <form onSubmit={agregarModulo} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          className="input"
          style={{ flex: '1 1 260px', marginTop: 0 }}
          placeholder="Añadir nuevo módulo al principio de la lista..."
          value={nuevoNombre}
          onChange={(e) => {
            setNuevoNombre(e.target.value);
            if (errorAlta) setErrorAlta('');
          }}
          aria-label="Nombre del nuevo módulo"
          aria-invalid={Boolean(errorAlta)}
          aria-describedby="error-alta-modulo"
        />
        <button type="submit" className="btn">Añadir módulo</button>
        <button type="button" className="btn btn-secondary" onClick={invertirOrden}>
          Invertir orden
        </button>
      </form>

      <div id="error-alta-modulo">
        {errorAlta && (
          <p role="alert" className="mensaje-error">
            {errorAlta}
          </p>
        )}
      </div>

      {/* Ticket 05: buscador en tiempo real */}
      <label htmlFor="buscador-modulos" style={{ display: 'block', marginTop: '1rem' }}>
        Buscar por nombre o código:
      </label>
      <input
        id="buscador-modulos"
        type="search"
        className="input"
        placeholder="Ej.: datos, PSP..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {/* Ticket 05: contador dinámico */}
      <p className="contador" aria-live="polite">
        Mostrando {modulosVisibles.length} de {modulos.length} módulos
      </p>

      <ul className="list">
        {modulosVisibles.map((modulo) => (
          // [CLAVE EXPOSICIÓN] La `key` va siempre en el elemento raíz del `.map()`
          <li key={modulo.id} className="list-item">
            <div>
              <span className="pill" style={{ marginRight: '0.6rem' }}>{modulo.codigo}</span>
              <strong>{modulo.nombre}</strong>
              <span style={{ color: 'var(--muted)', marginLeft: '0.5rem', fontSize: '0.85rem' }}>
                ({modulo.horas} h · key: <code className="code-inline">{modulo.id}</code>)
              </span>
            </div>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => eliminarModulo(modulo.id)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>

      {modulos.length === 0 ? (
        <p className="estado-vacio">No quedan módulos en la lista. Añade uno nuevo arriba.</p>
      ) : (
        modulosVisibles.length === 0 && (
          <p className="estado-vacio">Ningún módulo coincide con «{busqueda}».</p>
        )
      )}

      <p className="file-hint">
        Archivo para mostrar en VS Code: <code className="code-inline">src/components/04_ListasYKeys.jsx</code>
      </p>
    </section>
  );
}
