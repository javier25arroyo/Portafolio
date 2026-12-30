// Comprueba el sitio compilado: estructura, enlaces internos y palabras que no deben publicarse.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = 'dist';
assert.ok(existsSync(join(dist, 'index.html')), 'Falta dist/index.html');

const paginas = new Map(
  readdirSync(dist, { recursive: true })
    .map(String)
    .filter((f) => f.endsWith('.html'))
    .map((f) => ['/' + f.replaceAll('\\', '/').replace(/index\.html$/, ''), readFileSync(join(dist, f), 'utf8')]),
);

const prohibido = /se cay|caíd|OVSICORI|sismógraf|Mentana|Moka/i;

for (const [ruta, html] of paginas) {
  assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${ruta}: debe tener un solo h1`);
  assert.doesNotMatch(html, prohibido, `${ruta}: texto que no debe publicarse`);

  for (const [, valor] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(valor)) continue;
    const [camino, ancla] = valor.split('#');
    const destino = camino || ruta;
    const archivo = join(dist, destino.endsWith('/') ? destino + 'index.html' : destino);
    assert.ok(existsSync(archivo), `${ruta}: enlace roto ${valor}`);
    if (ancla) {
      const contenido = paginas.get(destino) ?? '';
      assert.match(contenido, new RegExp(`\\sid="${ancla}"`), `${ruta}: no existe el ancla ${valor}`);
    }
  }
}

console.log(`${paginas.size} páginas correctas en ${relative('.', dist)}/`);
