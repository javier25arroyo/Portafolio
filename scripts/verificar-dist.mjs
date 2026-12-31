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
  assert.match(html, /<title>[^<]*Javier Pérez Arroyo/, `${ruta}: nombre completo en el título`);
  const datos = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
  assert.ok(datos.some((d) => d['@type'] === 'Person' && d.name === 'Javier Pérez Arroyo'), `${ruta}: datos de la persona`);
  assert.doesNotMatch(html, /<(?:p|div|span)(?![^>]*\srole=)[^>]*\saria-label=/, `${ruta}: aria-label en un elemento sin rol`);
  const tarjeta = html.match(/<meta property="og:image" content="https:\/\/[^/]+([^"]+)"/)?.[1];
  assert.ok(tarjeta && existsSync(join(dist, tarjeta)), `${ruta}: falta la imagen para compartir`);
  const esError = ruta === '/404.html';
  assert.equal(html.includes('content="noindex"'), esError, `${ruta}: indexación`);
  assert.equal(html.includes('rel="canonical"'), !esError, `${ruta}: dirección canónica`);
  if (/\/(proyectos|projects)\//.test(ruta)) assert.ok(datos.some((d) => d['@type'] === 'BreadcrumbList'), `${ruta}: ruta de navegación`);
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

// Portadas: los cuatro casos en orden y los sitios enlazados, sin ejecutar JavaScript.
const slugs = ['sismo-platform', 'elecciones-2026', 'luis-diego-guillen', 'dra-emma'];
const titulos = ['Sismo Platform', 'Elecciones 2026', 'Luis Diego Guillén', 'Dra. Emma'];
const sitios = ['https://elecciones2026.lat/', 'https://www.luisdiegoguillen.com/', 'https://draemmacr.com/'];

for (const ruta of ['/', '/en/']) {
  const html = paginas.get(ruta);
  assert.ok(html, `Falta ${ruta}`);
  assert.match(html, /<h1[^>]*>\s*<span class="oculto"[^>]*>Javier Pérez Arroyo</, `${ruta}: nombre accesible`);
  assert.ok(html.includes('"ProfilePage"'), `${ruta}: página de perfil`);
  for (const id of ['proyectos', 'contacto', ...slugs]) assert.match(html, new RegExp(`\\sid="${id}"`), `${ruta}: falta #${id}`);
  const encontrados = [...html.matchAll(/<h2 class="titular"[^>]*>([^<]+)<\/h2>/g)].map(([, t]) => t.trim());
  assert.deepEqual(encontrados.slice(0, 4), titulos, `${ruta}: títulos en orden`);
  for (const sitio of sitios) assert.ok(html.includes(`href="${sitio}"`), `${ruta}: falta ${sitio}`);
}

// Casos: cada página enlaza a la misma en el otro idioma y al caso siguiente.
slugs.forEach((slug, i) => {
  const siguiente = slugs[(i + 1) % slugs.length];
  const [es, en] = [`/proyectos/`, `/en/projects/`];
  for (const [propia, otra] of [[es, en], [en, es]]) {
    const html = paginas.get(`${propia}${slug}/`);
    assert.ok(html, `Falta ${propia}${slug}/`);
    assert.ok(html.includes(`href="${otra}${slug}/"`), `${propia}${slug}/: cambio de idioma`);
    assert.ok(html.includes(`href="${propia}${siguiente}/"`), `${propia}${slug}/: caso siguiente`);
    if (slug === 'sismo-platform') assert.ok(!html.includes('target="_blank"'), 'Sismo Platform no enlaza a un sitio');
  }
});

console.log(`${paginas.size} páginas correctas en ${relative('.', dist)}/`);
