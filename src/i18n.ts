export type Idioma = 'es' | 'en';

export const nombre = 'Javier Pérez Arroyo';

export const rutaInicio = (idioma: Idioma) => (idioma === 'es' ? '/' : '/en/');

export const rutaCaso = (idioma: Idioma, slug: string) =>
  idioma === 'es' ? `/proyectos/${slug}/` : `/en/projects/${slug}/`;

export const contacto = {
  correo: 'mailto:javier25arojas@gmail.com',
  whatsapp: 'https://wa.me/50684408294',
  linkedin: 'https://www.linkedin.com/in/javier-arroyo-dev',
  github: 'https://github.com/javier25arroyo',
};

const es = {
  titulo: `${nombre} | Ingeniero de software`,
  descripcion:
    'Javier Pérez Arroyo, ingeniero de software en Costa Rica. Diseño y construyo productos de alta calidad, con marca propia.',
  saltar: 'Saltar al contenido',
  navegacion: 'Principal',
  proyectos: 'Proyectos',
  contacto: 'Contacto',
  otroIdioma: 'English',
  presentacion: 'Ingeniero de software. Diseño y construyo productos de alta calidad, con marca propia.',
  construyoCon: 'Construyo con',
  decision: 'Una decisión',
  hechoCon: 'Hecho con',
  visitar: 'Visitar',
  otraPestana: '(se abre en otra pestaña)',
  comoLoHice: 'Ver el caso',
  siguiente: 'Siguiente proyecto',
  disponible: 'Disponible para empleo y proyectos',
  hablemos: 'Hablemos',
  busco: 'Soy Javier Pérez Arroyo. Busco empleo y también clientes con proyectos nuevos.',
  correo: 'Correo',
  escribir: 'Escribir un correo',
  conversar: 'Abrir una conversación',
  perfiles: 'Perfiles',
  cv: 'CV',
  descargarCv: 'Descargar en español',
  archivoCv: '/assets/cv/CV_Javier_Pérez_ES.pdf',
  frase: 'Herramienta de ingeniería para visualizar eventos sísmicos en todo el país',
  estacion: 'Estación',
  estaciones: 'estaciones',
  de: 'de',
  faltaSenal: 'Falta señal: todavía no cuenta como sismo.',
  esSismo: 'Más de la mitad lo registró: cuenta como sismo.',
  ilustracion: 'Ilustración',
  registroAlt:
    'Ilustración: la señal de un sismo llega a ocho estaciones, una después de otra. El evento cuenta cuando lo registra más de la mitad.',
};

const en: typeof es = {
  titulo: `${nombre} | Software engineer`,
  descripcion:
    'Javier Pérez Arroyo, software engineer in Costa Rica. I design and build high-quality products with a brand of their own.',
  saltar: 'Skip to content',
  navegacion: 'Main',
  proyectos: 'Projects',
  contacto: 'Contact',
  otroIdioma: 'Español',
  presentacion: 'Software engineer. I design and build high-quality products with a brand of their own.',
  construyoCon: 'I build with',
  decision: 'One decision',
  hechoCon: 'Built with',
  visitar: 'Visit',
  otraPestana: '(opens in a new tab)',
  comoLoHice: 'View the case',
  siguiente: 'Next project',
  disponible: 'Open to jobs and client projects',
  hablemos: "Let's talk",
  busco: 'I am Javier Pérez Arroyo. I am looking for a job and also for clients with new projects.',
  correo: 'Email',
  escribir: 'Write an email',
  conversar: 'Start a conversation',
  perfiles: 'Profiles',
  cv: 'CV',
  descargarCv: 'Download in English',
  archivoCv: '/assets/cv/CV_Javier_Pérez_EN.pdf',
  frase: 'An engineering tool for visualizing seismic events across the country',
  estacion: 'Station',
  estaciones: 'stations',
  de: 'of',
  faltaSenal: 'Not enough signal: this is not an earthquake yet.',
  esSismo: 'More than half recorded it: it counts as an earthquake.',
  ilustracion: 'Illustration',
  registroAlt:
    'Illustration: the signal of an earthquake reaches eight stations, one after another. The event counts once more than half have recorded it.',
};

export const textos: Record<Idioma, typeof es> = { es, en };
