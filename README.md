# Portafolio de Javier Pérez Arroyo

Sitio personal en español e inglés: [www.javier25cr.dev](https://www.javier25cr.dev).
Hecho con Astro, CSS propio y TypeScript. Se publica en GitHub Pages.

## Comandos

Requiere Node 22.23.4 o superior y pnpm 11.

| Comando | Qué hace |
| --- | --- |
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Abre el sitio en `http://localhost:4321` |
| `pnpm test` | Prueba las rutas y los cálculos del movimiento |
| `pnpm build` | Genera el sitio en `dist/` |
| `pnpm verificar` | Revisa `dist/`: enlaces, títulos y textos que no deben publicarse |

Cada cambio que llega a `main` se prueba, se compila y se publica.

## Añadir un proyecto

1. Crea el mismo archivo en `src/content/casos/es/` y en `src/content/casos/en/`. El nombre del archivo es la dirección de la página.
2. Copia los campos de otro caso. `orden` define su lugar en la portada.
3. Guarda la captura en `src/assets/projects/`, en un formato cercano a 8:7.
4. Añade el proyecto a las listas de `scripts/verificar-dist.mjs`.

El primer proyecto usa la escena de `Registro.astro`, hecha para Sismo Platform. Los demás usan `Escena.astro` y necesitan `imagen` y `sitio`.

## Movimiento

`src/scripts/escenas.ts` liga las escenas al desplazamiento. Si el visitante prefiere menos movimiento, no tiene JavaScript o su ventana es muy baja, la página se muestra como secciones normales y completas.
