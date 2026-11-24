# Gears of War: Firefight — Tabletop Wargame (32mm)

Landing page estática y bilingüe (**Español / Inglés**) para el wargame táctico de escaramuzas basado en **Gears of War 1, 2 y 3** utilizando el sistema **Grimdark Future: Firefight (v3.6.0)**.

**Sitio en vivo (GitHub Pages):** https://jfcorobles.github.io/gow_wg/

## Características

- **100% Estático y sin backend**: Listo para alojarse en GitHub Pages o abrirse directamente en local (`index.html`).
- **Multi-idioma instantáneo (ES / EN)**: Cambio de idioma desde la barra superior con persistencia en `localStorage` y soporte por URL (`?lang=es` / `?lang=en`).
- **Reglas base y modos multijugador**: Preparación de mesa, 4 acciones por activación, mecánicas principales y variantes **2 vs 2**, **Todos contra Todos (3–4)** y **Horda Cooperativa (IA)**.
- **33 Unidades con Tarjetas Tácticas**: Facciones **CGO**, **Horda Locust** y **Lambent** (juego base GoW 1 + expansión GoW 2 y 3), con filtros por facción, era, búsqueda y ordenamiento.
- **Constructor de Escuadrón (Client-Side)**: Control de presupuesto en tiempo real, guardado local, exportación de lista al portapapeles e impresión de tarjetas listas para la mesa (`@media print`).
- **5 Escenarios oficiales**: Listas balanceadas con carga directa al constructor de escuadrón.
- **Guía de escala 32mm y glosario**: Comparativa visual proporcional de peanas (`25mm`–`100mm`) y buscador de las 24 reglas especiales.

## Estructura del proyecto

```text
gow_wg/
├── index.html                           # Página principal
├── favicon.ico                          # Favicon Carmesí
├── assets/
│   ├── hero-bg.jpg                      # Fondo atmosférico del Hero
│   └── favicon.svg                      # Favicon vectorial
├── css/
│   └── styles.css                       # Estilos basados en tokens CSS + @media print
├── js/
│   ├── data.js                          # Datos bilingües (unidades, reglas, escenarios, escala)
│   ├── domain.js                        # Lógica pura de negocio (filtros, estrategias, presupuesto)
│   ├── i18n.js                          # Servicio de internacionalización ES/EN
│   ├── store.js                         # Store reactivo (Pub/Sub) y adaptador de persistencia
│   ├── views.js                         # Renderizadores de interfaz con caché DOM
│   └── main.js                          # Composition root y manejo de eventos
├── tests/
│   └── domain.test.mjs                  # Pruebas unitarias nativas (node --test)
├── gears_of_war_1_firefight_rules.json  # Reglas base GoW 1 (fuente)
├── gears_of_war_2_3_expansion.json      # Expansión GoW 2 y 3 (fuente)
└── sizes.md                             # Tabla de referencia de peanas y alturas
```

## Uso local y pruebas

Puedes abrir `index.html` directamente en tu navegador, o levantar un servidor local:

```bash
python -m http.server 8080
```

Para ejecutar la suite de pruebas unitarias (requiere Node.js 18+):

```bash
node --test tests/domain.test.mjs
```

## Créditos y aviso

Proyecto comunitario sin fines de lucro inspirado en el universo de *Gears of War* y adaptado al reglamento *Grimdark Future: Firefight (v3.6.0)*.
