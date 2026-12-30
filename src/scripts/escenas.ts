import {
  acotar,
  avance,
  cuentaComoSismo,
  escalaTilde,
  estacionesConSenal,
  llegadas,
  sacudida,
  salidaSuave,
  seguir,
} from './movimiento';

const uno = (selector: string, raiz: ParentNode = document) =>
  raiz.querySelector<HTMLElement>(selector)!;
const todos = (selector: string, raiz: ParentNode = document) => [
  ...raiz.querySelectorAll<HTMLElement>(selector),
];

/**
 * Liga las escenas al desplazamiento. Sin este script, con movimiento reducido
 * o si una escena no cabe en la ventana, la página queda como secciones normales.
 */
export function iniciarEscenas() {
  const html = document.documentElement;
  const calma = matchMedia('(prefers-reduced-motion: reduce)');

  const cabecera = uno('[data-cabecera]');
  const portada = uno('[data-escena="portada"]');
  const registro = uno('[data-escena="registro"]');
  const casos = todos('[data-escena="caso"]');
  const pie = uno('[data-pie]');

  const tilde = uno('[data-tilde]');
  const datos = todos('[data-pieza]', portada);
  const palabras = todos('[data-palabra]', registro);
  const estaciones = todos('[data-estacion]', registro);
  const tapa = uno('[data-tapa]', registro);
  const contador = uno('[data-contador]', registro);
  const letras = todos('[data-letra]', pie);
  const fijo = (escena: HTMLElement) => uno('[data-fijo]', escena);
  const paneles = casos.map((caso) => ({
    fijo: fijo(caso),
    medio: uno('[data-medio]', caso),
    filo: uno('[data-filo]', caso),
  }));

  // Cada elemento recibe su estilo: una variable en el padre recalcularía a todos los hijos.
  const pintados = new Set<HTMLElement>();
  const poner = (el: HTMLElement, estilo: Partial<CSSStyleDeclaration>) => {
    pintados.add(el);
    Object.assign(el.style, estilo);
  };

  let activo = false;
  let cuadro = 0;
  let previo = 0;
  let y = scrollY;
  let alto = 0;
  let escalaMaxima = 1;
  let altoPalabra = 0;
  let pieza = { inicio: 0, alto: 0 };
  /** Tramos de cada proyecto: cuándo empieza a subir, cuánto tarda y cuánto se queda. */
  let tramos: { inicio: number; subida: number; pausa: number }[] = [];

  function medir() {
    const barra = cabecera.offsetHeight;
    alto = fijo(portada).offsetHeight;
    escalaMaxima = (3.4 * Math.max(innerHeight, innerWidth * 0.45)) / tilde.offsetHeight;
    altoPalabra = palabras[0].offsetHeight;
    const arriba = (el: HTMLElement) => el.getBoundingClientRect().top + scrollY - barra;
    tramos = [registro, ...casos].map((escena, i, lista) => {
      const subida = uno('[data-ancla]', escena).offsetTop;
      const inicio = arriba(escena);
      const fin =
        i + 1 < lista.length ? arriba(lista[i + 1]) : inicio + escena.offsetHeight - alto;
      return { inicio, subida, pausa: fin - inicio - subida };
    });
    pieza = { inicio: arriba(pie) + barra, alto: pie.offsetHeight };
  }

  function pintarRegistro(ahora: number) {
    const { inicio, pausa } = tramos[0];
    const p = avance(ahora, inicio, pausa);
    const t = acotar((p - 0.1) / 0.78);
    const n = estacionesConSenal(llegadas, t);

    poner(tapa, { transform: `translateX(${t * 101}%)` });
    estaciones.forEach((el, i) => el.toggleAttribute('data-espera', i >= n));
    contador.textContent = String(n);
    registro.toggleAttribute('data-falta', !cuentaComoSismo(n, llegadas.length));

    // Las palabras suben en orden; luego la señal las recorre, las sacude y se apaga.
    const entrada = acotar((ahora - inicio) / (alto * 0.34) + 0.26);
    const reposo = 1 - acotar((p - 0.8) / 0.12);
    palabras.forEach((el, i) => {
      const v = salidaSuave(acotar(entrada * 2 - i / palabras.length));
      const golpe = sacudida(t - 0.07 - i * 0.035) * reposo;
      poner(el, {
        opacity: String(v),
        transform: `translateY(${((1 - v) * 0.7 + golpe) * altoPalabra}px)`,
      });
    });
  }

  function pintar(ahora: number) {
    cuadro = 0;
    if (!activo) return;
    y = seguir(y, scrollY, Math.min(200, Math.max(1, ahora - previo)));
    previo = ahora;

    // Portada: la tilde crece hasta llenar la pantalla.
    const p = avance(y, 0, tramos[0].inicio);
    poner(tilde, { transform: `skewX(-32deg) scale(${escalaTilde(p, escalaMaxima)})` });
    const visible = 1 - acotar((p - 0.08) / 0.26);
    datos.forEach((el) =>
      poner(el, { opacity: String(visible), transform: `translateY(${(visible - 1) * 24}px)` }),
    );
    const llena = p > 0.93;
    registro.toggleAttribute('data-visible', llena);
    pintarRegistro(y);

    // Proyectos: el borde sube y descubre el siguiente; la columna no se mueve.
    const subidas = casos.map((_, i) => avance(y, tramos[i + 1].inicio, tramos[i + 1].subida));
    paneles.forEach((panel, i) => {
      const falta = 1 - subidas[i];
      const siguiente = subidas[i + 1] ?? 0;
      poner(panel.fijo, { clipPath: `inset(${falta * 100}% 0 0 0)` });
      poner(panel.medio, { transform: `translateY(${(falta - siguiente * 0.1) * alto}px)` });
      poner(panel.filo, {
        opacity: falta > 0 && falta < 1 ? '1' : '0',
        transform: `translateY(${falta * alto}px)`,
      });
    });
    cabecera.toggleAttribute('data-acento', llena && (subidas[0] ?? 0) < 0.99);

    const cierre = acotar((y + innerHeight - pieza.inicio) / (pieza.alto * 0.95));
    letras.forEach((el, i) => {
      const v = salidaSuave(acotar(cierre * 1.5 - i * 0.07));
      poner(el, { transform: `translateY(${(1 - v) * 70}%)` });
    });

    if (y !== scrollY) pedir();
  }

  function pedir() {
    if (cuadro || !activo) return;
    if (y === scrollY) previo = performance.now() - 16;
    cuadro = requestAnimationFrame(pintar);
  }

  function restaurar() {
    pintados.forEach((el) => {
      el.style.transform = el.style.opacity = el.style.clipPath = '';
    });
    pintados.clear();
    estaciones.forEach((el) => el.removeAttribute('data-espera'));
    contador.textContent = String(llegadas.length);
    registro.removeAttribute('data-falta');
    registro.removeAttribute('data-visible');
    cabecera.removeAttribute('data-acento');
  }

  /** Activa las escenas solo si el visitante acepta movimiento y todo cabe en la ventana. */
  function ajustar() {
    // La tilde crecida y las piezas desplazadas falsean la medida: primero se quitan.
    // No sirve scrollHeight: Chrome conserva el valor de la tilde crecida.
    restaurar();
    html.toggleAttribute('data-movimiento', !calma.matches);
    activo =
      !calma.matches &&
      [portada, registro, ...casos].every((escena) => {
        const caja = fijo(escena);
        const fondo = caja.getBoundingClientRect().bottom + 2;
        return todos('*', caja).every((el) =>
          [...el.getClientRects()].every((r) => r.bottom <= fondo),
        );
      });
    html.toggleAttribute('data-movimiento', activo);
    if (!activo) return;
    medir();
    y = scrollY;
    cancelAnimationFrame(cuadro);
    pintar(performance.now());
  }

  // Con teclado, lleva a la vista el proyecto que recibe el foco aunque otro lo tape.
  document.addEventListener('focusin', ({ target }) => {
    if (!activo || !(target instanceof HTMLElement) || !target.matches(':focus-visible')) return;
    const i = [registro, ...casos].findIndex((escena) => escena.contains(target));
    if (i >= 0) {
      const { inicio, subida, pausa } = tramos[i];
      const desde = inicio + subida;
      if (scrollY < desde || scrollY > desde + pausa) scrollTo({ top: desde, behavior: 'instant' });
    } else if (portada.contains(target)) {
      scrollTo({ top: 0, behavior: 'instant' });
    }
  });

  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', ajustar);
  calma.addEventListener('change', ajustar);
  document.fonts.ready.then(ajustar);
  ajustar();
}
