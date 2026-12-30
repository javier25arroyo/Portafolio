/** Momento, de 0 a 1, en que la señal ilustrativa llega a cada estación. */
export const llegadas = [0.13, 0.21, 0.256, 0.348, 0.402, 0.458, 0.548, 0.606];

export const acotar = (x: number) => Math.min(1, Math.max(0, x));

/** Avance, de 0 a 1, de una posición dentro de un tramo de la página. */
export const avance = (y: number, inicio: number, largo: number) =>
  largo > 0 ? acotar((y - inicio) / largo) : Number(y >= inicio);

/** Acerca un valor a su meta con amortiguación, sin rebote. */
export function seguir(actual: number, meta: number, dt: number) {
  const siguiente = actual + (meta - actual) * (1 - Math.exp(-dt / 70));
  return Math.abs(meta - siguiente) < 0.4 ? meta : siguiente;
}

export const salidaSuave = (x: number) => 1 - (1 - x) ** 3;

/** Escala geométrica: la tilde parece crecer a ritmo constante. */
export const escalaTilde = (p: number, maxima: number) => maxima ** acotar((p - 0.06) / 0.84);

export const estacionesConSenal = (tiempos: number[], t: number) =>
  tiempos.filter((llegada) => llegada < t).length;

export const cuentaComoSismo = (conSenal: number, total: number) => conSenal > total / 2;

/** Oscilación que se apaga, en proporción a la altura de la letra. */
export const sacudida = (t: number) =>
  t > 0 ? 0.15 * Math.exp(-t * 11) * Math.sin(t * 95) : 0;
