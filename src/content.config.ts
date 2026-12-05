import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog. Cada artículo es una carpeta src/content/blog/<slug>/ con index.md y sus
// imágenes. La fábrica de contenido publica creando esa carpeta y haciendo commit;
// el sitio se reconstruye y el VPS lo toma solo.
const blog = defineCollection({
  loader: glob({
    pattern: '**/index.{md,mdx}',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.replace(/\/index\.mdx?$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string().max(110),
      descripcion: z.string().max(170),
      fecha: z.coerce.date(),
      actualizado: z.coerce.date().optional(),
      imagen: image(),
      alt: z.string(),
      etiquetas: z.array(z.string()).default([]),
      // Guía de la ayuda relacionada (por ejemplo /ayuda/#celular) para el recuadro lateral
      servicio: z.string().optional(),
      fuente: z.enum(['manual', 'fabrica']).default('manual'),
      borrador: z.boolean().default(false),
    }),
});

export const collections = { blog };
