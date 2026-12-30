---
titulo: Sismo Platform
orden: 1
anio: '2026'
tipo: Tool for a power utility
resumen: Brings together in one place the seismic readings of ICE, Costa Rica's power utility.
decision: "An earthquake counts only when more than half of the stations record it."
tecnologias: [Java, Spring Boot, Angular, TypeScript, SQL Server, Leaflet, Chart.js, Docker]
---

## Problem

ICE measures earthquakes with instruments spread across the country. Each one delivered its readings in a different format, and some were stored in a different database from the rest.

## Decisions

**A new application.** The previous one was old and repeated data across about five views, spread over different sections. I advised the engineers to build a new one and consolidated every reading into a single piece of software.

**More than one earthquake source.** The platform queries Costa Rica's National Seismological Network (RSN) and the United States Geological Survey (USGS) separately. Each source has its own retries and limits, so neither depends on the other.

**An earthquake needs confirmation.** An event is kept only when there is data from more than half of the stations. That is what the illustration on this page shows.

## Outcome

The application went into operation in five months. In one place, engineers can see earthquakes in real time and the accelerograms, which are the record of ground motion at each station.
