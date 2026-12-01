# M10.2 · Evolución de Aplicación React (JSX)

**Autor:** Víctor de Lucas Fernández · Desarrollo de Interfaces (DAM2)

**Repositorio:** https://github.com/delucasfernandezvictor-arch/React-PR

**Aplicación desplegada:** https://react-pr-eight.vercel.app/

Proyecto base `m10-2-jsx-react-demo` (React 18 + Vite) evolucionado de demo técnica a prototipo funcional, implementando los 10 tickets del backlog del sprint.

## Mejoras implementadas

| Ticket | Archivo | Resumen |
|---|---|---|
| 01 | `App.jsx`, `index.css` | Botón de tema claro/oscuro en el `<header>` que cambia la clase del contenedor principal (paletas con variables CSS, preferencia recordada) y `<footer>` corporativo con el año calculado con `new Date().getFullYear()`. |
| 02 | `01_SintaxisYFragmentos.jsx` | `#campo-alumno` como input controlado con `useState`; error en rojo con `role="alert"` si tiene 1–2 caracteres y saludo en tiempo real a partir de 3. |
| 03 | `02_ExpresionesYEstilos.jsx` | `<select>` de IVA (21 %, 10 %, 4 %), descuento limitado a 0–50 %, desglose con 2 decimales y total resaltado en verde con `style={{ }}` cuando hay descuento. |
| 04 | `03_RenderizadoCondicional.jsx` | Corregida la trampa del 0 (`!!notificaciones && …`), botón "Marcar todas como leídas" con `disabled={notificaciones === 0}` y estado vacío "Estás al día…". |
| 05 | `04_ListasYKeys.jsx` | Bloqueo de módulos duplicados sin distinguir mayúsculas, buscador por nombre o código y contador "Mostrando X de Y módulos". |
| 06 | `05_EventosYSeguridadXSS.jsx` | Historial de los últimos 5 eventos con `.map()` y `key` única, botón "Limpiar historial" y 3 botones que cargan payloads XSS de prueba. |
| 07 | `06_DemoIntegradora.jsx` | Buscador por nombre combinable con "Solo aprobados", ordenación por nota (↓/↑) y nombre (A–Z), y estado vacío. |
| 08 | `06_DemoIntegradora.jsx` | Expedientes en `useState` y formulario controlado de alta (nombre obligatorio, nota 0–10, módulos separados por comas) con id único. |
| 09 | `ResumenKPIs.jsx` | Componente reutilizable `<ResumenKPIs alumnos={...} />`: total, nota media (2 decimales) y % de aprobados sobre la lista visible. |
| 10 | `06_DemoIntegradora.jsx` | Persistencia automática en `localStorage`, botón "Restablecer datos iniciales", consola sin errores ni avisos de `key` y `npm run build` limpio. |

Además se corrigió un error del proyecto base: el payload XSS inicial de `05_EventosYSeguridadXSS.jsx` tenía comillas dobles anidadas y el proyecto no compilaba.

## Puesta en marcha

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
npm run preview  # sirve el build de producción
```

## Estructura

```
src/
├── App.jsx                     # Layout, pestañas, tema y footer
├── index.css                   # Variables CSS de los temas claro/oscuro
├── main.jsx
└── components/
    ├── 01_SintaxisYFragmentos.jsx
    ├── 02_ExpresionesYEstilos.jsx
    ├── 03_RenderizadoCondicional.jsx
    ├── 04_ListasYKeys.jsx
    ├── 05_EventosYSeguridadXSS.jsx
    ├── 06_DemoIntegradora.jsx
    └── ResumenKPIs.jsx
```

## Flujo de trabajo Git

Un commit por ticket (`feat: ticket NN …`). El trabajo se sube primero a la rama `desarrollo` y después se fusiona en `main`, que es la rama que despliega Vercel (Build Command `npm run build`, Output Directory `dist`).
