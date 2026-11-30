# Grimorio

**Tu libro de disciplina.** Una app web oscura, gótica y minimalista que junta tareas, hábitos, gimnasio, dinero, estudio y enfoque, y convierte cada acción en XP para subir de nivel. Si fallas, te castiga.

Se basa en las ideas de *Hábitos atómicos* (James Clear): la tarjeta de puntuación + / – / =, la acumulación de hábitos, la identidad y la regla de nunca fallar dos veces.

<p align="center">
  <img src="docs/img/hoy.jpg" width="200" alt="Pantalla Hoy">
  <img src="docs/img/tarjeta.jpg" width="200" alt="Tarjeta de puntuación">
  <img src="docs/img/gym.jpg" width="200" alt="Gimnasio">
  <img src="docs/img/dinero.jpg" width="200" alt="Dinero">
</p>

## Funciones

- **Niveles y rangos:** 11 rangos (de Novicio a Inmortal), barra de XP, 16 logros y animaciones al subir.
- **Castigos:** el "juicio del día" resta XP por tareas sin hacer, hábitos fallados y días perdidos.
- **Hábitos:** buenos, malos y neutrales, rachas, vista semanal y la tarjeta de puntuación del libro.
- **Gimnasio:** rutinas, registro de series, temporizador de descanso, récords, progresión doble y plan por bloques (Base, Volumen, Descarga, Empuje).
- **Enfoque:** Pomodoro, temporizador y cronómetro ligados a proyectos de estudio.
- **Dinero:** gastos e ingresos por categoría, presupuesto, proyección y gráficos.
- **Agenda, cuerpo, frases motivadoras programables y dashboard mensual** con historia animada.
- Todo se puede activar, desactivar y ajustar.

## Usarla

1. Abre `index.html` en el navegador, o publícala gratis con **GitHub Pages** (Settings → Pages → rama `main`, carpeta `/`).
2. En el iPhone: abre la página en Safari → Compartir → **Agregar a pantalla de inicio**.

Los datos se guardan en el `localStorage` del navegador. Dentro de Claude (como artifact) además se sincronizan con la base de datos privada del usuario. Haz respaldos desde **Ajustes → Tus datos**.

## Tecnologías

HTML, CSS y JavaScript puros, en un solo archivo y sin frameworks ni dependencias. Gráficos en SVG propio, partículas en Canvas 2D, sonidos con Web Audio API y fuentes Cinzel e Inter de Google Fonts.

## Desarrollo

```bash
# edita los archivos de src/ y vuelve a generar index.html
python3 build.py
```

| Archivo | Contenido |
| --- | --- |
| `src/shell.html` | Estructura de la página |
| `src/style.css` | Estilos, animaciones y tema |
| `src/core.js` | Estado, guardado, niveles, castigos, sonidos, partículas, formularios y gráficos |
| `src/views.js` | Cada pantalla de la app |
| `src/actions.js` | Botones, temporizadores, gimnasio, respaldos y arranque |
| `src/personal.js` | Opcional e ignorado por git: tus rutinas y datos para tu propia copia |

La documentación completa está en [docs/MANUAL.md](docs/MANUAL.md).

## Contribuir

Los *issues* y *pull requests* son bienvenidos: nuevas funciones, traducciones, temas de color o correcciones.

## Licencia

[MIT](LICENSE)
