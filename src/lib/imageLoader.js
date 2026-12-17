// Loader de next/image para la exportación estática: antepone el basePath a
// las rutas locales. Las imágenes no se redimensionan (no hay servidor).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function imageLoader({ src, width }) {
    if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) return src;
    const path = basePath && !src.startsWith(basePath + '/') ? basePath + src : src;
    return `${path}?w=${width}`;
}
