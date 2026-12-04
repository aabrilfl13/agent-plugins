# agent-plugins

Marketplace privado de plugins compartidos para todos los proyectos.
Funciona en **Claude Code** y en **OpenAI Codex** con los mismos archivos.

## Estructura

```
.claude-plugin/marketplace.json    # lista de plugins para Claude Code
.agents/plugins/marketplace.json   # lista de plugins para Codex
plugins/<plugin>/
  .claude-plugin/plugin.json       # ficha del plugin para Claude Code
  .codex-plugin/plugin.json        # ficha del plugin para Codex
  skills/<skill>/SKILL.md          # skills (las leen los dos)
  hooks/hooks.json                 # hooks (opcional, mismo formato en los dos)
```

Plugins:

- `project-management`: gestión de proyectos en Notion.
  - `project-structure`: la estructura común de todos los proyectos (Proyecto > Milestone >
    Epic > Tarea > Subtarea, Sprints y PRs): bases, propiedades, opciones y qué lleva cada
    página nueva. También crea un proyecto nuevo con esa estructura ("crea un proyecto
    nuevo llamado X").
  - `plan-writer`: escribe los planes (milestones, epics, tareas y sus pasos) con esa
    estructura.
  - `task-workflow`: mueve las tareas mientras se trabaja (In Progress al empezar, In Review
    al abrir la PR, In Test al fusionarla; Done solo si dices que sí) y crea la fila de cada
    PR con el icono de git de su color (verde abierta, morado fusionada, rojo cerrada sin
    fusionar). Un hook se lo recuerda al agente al crear la rama y al abrir, fusionar o
    cerrar una PR.
  - Lo propio de cada proyecto (prefijo de tareas, ids de sus bases, repos, idioma) va en
    `.plan-writer.md` en la raíz de su repo. Si no existe, la skill lo prepara contigo.
- `caveman`: modo caveman (respuestas cortas, sin relleno) activo al arrancar, en los
  subagentes y con un recordatorio en cada mensaje; y las
  skills `caveman`, `ultracave`, `megacave`, `caveman-commit` y `caveman-review`.
  Recortado de [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman)
  (Apache-2.0): sin estadísticas, cloud ni statusline.
- `ponytail`: modo ponytail (el cambio más pequeño que resuelve la tarea entera) activo
  al arrancar, en los subagentes y con un recordatorio en cada mensaje; y las skills
  `ponytail`, `ponytail-review`, `ponytail-audit` y `ponytail-debt`. Recortado de
  [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) (MIT): sin
  benchmark, statusline, tablero ni mapa del código.

## Instalar

**Claude Code** (en el ordenador):

```
/plugin marketplace add aabrilfl13/agent-plugins
/plugin install project-management@agent-plugins
```

**Claude Code en la nube / móvil**: cada sesión arranca limpia. Añade esto al
`.claude/settings.json` del repo del proyecto y se instala solo:

```json
{
  "extraKnownMarketplaces": {
    "agent-plugins": { "source": { "source": "github", "repo": "aabrilfl13/agent-plugins" } }
  },
  "enabledPlugins": { "project-management@agent-plugins": true }
}
```

**Codex**:

```bash
codex plugin marketplace add aabrilfl13/agent-plugins
codex plugin add project-management@agent-plugins
```

Si el plugin trae hooks, en Codex abre `/hooks` y márcalos como de confianza.

Como el repo es privado, el ordenador necesita acceso a GitHub (`gh auth login`
o clave SSH).

## Actualizar

- Claude Code: `/plugin marketplace update agent-plugins`
- Codex: `codex plugin marketplace upgrade agent-plugins`

## Añadir algo

- **Skill nueva**: `plugins/<plugin>/skills/<nombre>/SKILL.md`:

  ```markdown
  ---
  name: nombre
  description: Qué hace y cuándo usarla (el agente decide por esta línea).
  ---

  Instrucciones...
  ```

- **Hook**: `plugins/<plugin>/hooks/hooks.json`. En Codex declara además
  `"hooks": "./hooks/hooks.json"` en `.codex-plugin/plugin.json`.
- **Plugin nuevo**: copia `plugins/project-management`, cámbiale el nombre y añádelo a los
  dos `marketplace.json`.
- Sube `version` en los dos `plugin.json` en cada cambio, para que las
  instalaciones detecten la actualización.

Comprobar antes de subir: `claude plugin validate .`

## Actualizaciones de caveman y ponytail

`.github/workflows/sync-upstream.yml` copia cada mes (día 1) las skills y licencias que
usamos de `JuliusBrussee/caveman` y `DietrichGebert/ponytail` y, si han cambiado, abre un
PR. Revísalo antes de fusionarlo. Se puede lanzar a mano en GitHub → Actions → "Sync
upstream skills" → Run workflow. Los hooks son nuestros y no se tocan.
