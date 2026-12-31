---
titulo: Sismo Platform
orden: 1
anio: '2026'
tipo: Herramienta para el ICE
resumen: Reúne en un mismo lugar las lecturas sísmicas del Instituto Costarricense de Electricidad (ICE).
decision: "Un sismo cuenta solo si lo registra más de la mitad de las estaciones."
tecnologias: [Java, Spring Boot, Angular, TypeScript, SQL Server, Leaflet, Chart.js, Docker]
---

## Problema

El ICE mide sismos con instrumentos repartidos por todo el país. Cada uno entregaba sus lecturas en un formato distinto, y algunas se guardaban en una base de datos distinta de la del resto.

## Decisiones

**Una aplicación nueva.** La anterior era antigua y repetía datos en unas cinco vistas, repartidas en distintas secciones. Recomendé a los ingenieros hacer una nueva y consolidé todas las lecturas en un mismo software.

**Más de una fuente de sismos.** La plataforma consulta por separado la Red Sismológica Nacional (RSN) y el Servicio Geológico de Estados Unidos (USGS). Cada fuente tiene sus propios reintentos y límites, así que ninguna depende de la otra.

**Un sismo necesita confirmación.** El evento solo se conserva si hay datos de más de la mitad de las estaciones. Eso es lo que muestra la ilustración de esta página.

## Resultado

La aplicación entró en operación en cinco meses. Los ingenieros consultan en un mismo lugar los sismos en tiempo real y los acelerogramas, que son el registro del movimiento del suelo en cada estación.
