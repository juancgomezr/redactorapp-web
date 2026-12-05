import { getCollection } from 'astro:content';

export async function articulos() {
  const hoy = new Date();
  return (await getCollection('blog', ({ data }) => !data.borrador && data.fecha <= hoy)).sort(
    (a, b) => b.data.fecha.getTime() - a.data.fecha.getTime(),
  );
}

export const fechaLarga = (d: Date) =>
  d.toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const slugEtiqueta = (t: string) =>
  t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
