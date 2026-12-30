import { getCollection, type CollectionEntry } from 'astro:content';
import type { Idioma } from './i18n';

export type Caso = CollectionEntry<'casos'>;

/** «es/dra-emma» → «dra-emma» */
export const slugDe = (caso: Caso) => caso.id.split('/')[1];

export const dominio = (sitio: string) => new URL(sitio).hostname.replace(/^www\./, '');

export async function casosDe(idioma: Idioma) {
  const casos = await getCollection('casos', ({ id }) => id.startsWith(`${idioma}/`));
  return casos.sort((a, b) => a.data.orden - b.data.orden);
}
