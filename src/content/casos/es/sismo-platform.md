---
titulo: Sismo Platform
orden: 1
anio: '2026'
tipo: Herramienta de ingeniería para el ICE
resumen: Monitorea sismos en tiempo real y visualiza los datos de los acelerógrafos del ICE.
decision: "Un sismo cuenta solo si lo registra más de la mitad de las estaciones."
tecnologias: [Java, Spring Boot, Angular, TypeScript, SQL Server, Leaflet, Chart.js, Docker]
---

## Problema

El ICE mide sismos con instrumentos repartidos por todo el país. Cada uno entregaba sus lecturas en un formato distinto, y unas se guardaban en una base de datos diferente a la de otras.

## Decisiones

**Una aplicación nueva.** La anterior era antigua y repetía datos en unas cinco vistas, repartidas en distintas secciones. Recomendé a los ingenieros hacer una nueva y reuní esos datos en un mismo lugar. Entró en operación en cinco meses.

**Una sola plataforma para todas las lecturas.** Consolidé las mediciones en un mismo software, en lugar de mantener una herramienta por instrumento.

**Más de una fuente de sismos.** La plataforma consulta la RSN y el USGS por separado. Cada fuente tiene sus propios reintentos y límites, así que ninguna depende de la otra.

**Un sismo necesita confirmación.** El evento solo se conserva si hay datos de más de la mitad de las estaciones. Eso es lo que muestra la ilustración de la portada.

## Resultado

Las lecturas se consultan en un mismo lugar: los sismos en tiempo real y los acelerogramas de cada estación.
