import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { articulos } from '../../data/blog';

export async function GET(context: APIContext) {
  const lista = await articulos();
  return rss({
    title: 'Blog de RedactorApp',
    description: 'Documentación clínica mejor y en menos tiempo.',
    site: context.site!,
    items: lista.map((a) => ({ title: a.data.titulo, description: a.data.descripcion, pubDate: a.data.fecha, link: `/blog/${a.id}/`, categories: a.data.etiquetas })),
    customData: '<language>es</language>',
  });
}
