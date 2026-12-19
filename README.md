# Jujutsu Kaisen — Simulador, Tienda y Exorcismo (Pre-entrega 6)

Aplicación web interactiva temática de *Jujutsu Kaisen* desarrollada en HTML, CSS y JavaScript. Incluye tirada diaria gacha con cuadros de diálogo, tienda con control de stock, exorcismos diarios por grado (A, B y C) e interacción con un array de objetos mediante funciones de orden superior.

## Estructura del proyecto

- `index.html`: interfaz, HUD de kaisen/equipo, botones de acción y grilla del catálogo.
- `js/main.js`: clase `Personaje`, `personajesPool`, `inventarioUsuario`, lógica de gacha/compras/exorcismos y consultas con HOS.
- `imagenes Juyutsu Kaisen/`: retratos `.png` de los personajes.

## Funciones de orden superior (Pre-entrega 6)

Sobre `personajesPool` e `inventarioUsuario`:

- `find`: busca un personaje por `id` o coincidencia de `nombre` (`buscarPersonajePorCriterio`), además de ubicar ítems en compras y HUD.
- `filter`: filtra personajes disponibles (`stock > 0`) o por rareza (`Comun`, `Raro`, `Especial`) en `filtrarPersonajes` y `contarPorGrado`.
- `map`: genera fichas resumidas con stock y valor en kaisen (`obtenerReporteCatalogo`).
- `reduce`: calcula el valor total en stock y el costo acumulado del inventario del usuario.

## Cómo probarlo

1. Abrí `index.html` con Live Server (o un servidor local).
2. Abrí la consola del navegador (`F12` → **Console**).
3. Probá:
   - **Buscar / Filtrar pool (prompt)**: ingresá `gojo`, `yuji`, `disponibles`, `Comun`, `Raro` o `Especial`.
   - **Reporte stock y equipo (consola)**: revisá el `console.table` y los totales.
   - **Tirada diaria Gacha** o **Comprar** + **Exorcismo A/B/C** para ver cambios en HUD y stock.
