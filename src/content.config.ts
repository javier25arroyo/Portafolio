import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const casos = defineCollection({
  // El id conserva la carpeta del idioma: «es/dra-emma».
  loader: glob({ base: './src/content/casos', pattern: '{es,en}/*.md' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      orden: z.number(),
      anio: z.string(),
      tipo: z.string(),
      resumen: z.string(),
      decision: z.string(),
      tecnologias: z.array(z.string()).min(1),
      sitio: z.url().optional(),
      imagen: image().optional(),
      imagenAlt: z.string().optional(),
    }),
});

export const collections = { casos };
