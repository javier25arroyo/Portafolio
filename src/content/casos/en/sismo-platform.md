---
titulo: Sismo Platform
orden: 1
anio: '2026'
tipo: Engineering tool for ICE, Costa Rica's power utility
resumen: Monitors earthquakes in real time and visualizes data from ICE's accelerographs.
decision: "An earthquake counts only when more than half of the stations record it."
tecnologias: [Java, Spring Boot, Angular, TypeScript, SQL Server, Leaflet, Chart.js, Docker]
---

## Problem

ICE measures earthquakes with instruments spread across the country. Each one delivered its readings in a different format, and some were stored in a different database from the rest.

## Decisions

**A new application.** The previous one was old and repeated data across about five views, spread over different sections. I advised the engineers to build a new one and brought that data together in one place. It went into operation in five months.

**One platform for every reading.** I consolidated the measurements into a single piece of software instead of keeping one tool per instrument.

**More than one earthquake source.** The platform queries RSN and USGS separately. Each source has its own retries and limits, so neither depends on the other.

**An earthquake needs confirmation.** An event is kept only when there is data from more than half of the stations. That is what the illustration on the home page shows.

## Outcome

Readings are available in one place: earthquakes in real time and the accelerograms from each station.
