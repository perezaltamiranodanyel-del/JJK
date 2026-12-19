// Clase Personaje: define cada hechicero con sus datos visuales, grado, precio y stock
class Personaje {
    constructor(id, nombre, rol, rareza, descripcion, imagen, precio = 5, stock = 5) {
        this.id = id;
        this.nombre = nombre;
        this.rol = rol;
        this.rareza = rareza; // "Comun", "Raro" o "Especial"
        this.descripcion = descripcion;
        this.imagen = imagen;
        this.precio = precio;
        this.stock = stock;
    }

    // Descuenta 1 unidad del stock si hay disponibilidad
    consumirStock() {
        if (this.stock > 0) {
            this.stock -= 1;
            return true;
        }
        return false;
    }

    // Devuelve resumen legible para consola
    obtenerEstado() {
        return `${this.nombre} [${this.rareza}] | Stock: ${this.stock} | Precio: ${this.precio} kaisen`;
    }
}

// Configuracion economica y de recompensas diarias por grado
const PRECIO_PERSONAJE = 5;
const RECOMPENSAS_GRADO = {
    A: { clave: "Comun", etiqueta: "A · Comun", regalo: 1, minimoRequerido: 2, zona: "Kioto" },
    B: { clave: "Raro", etiqueta: "B · Raro", regalo: 2, minimoRequerido: 1, zona: "Fushima" },
    C: { clave: "Especial", etiqueta: "C · Clase Especial", regalo: 3, minimoRequerido: 1, zona: "Kioto / Fushima" }
};

let saldoKaisen = 0;
const inventarioUsuario = [];
const exorcismosRealizadosHoy = {
    A: false,
    B: false,
    C: false
};

// Catalogo con IDs unicos, nombres diferenciados, precio 5 y stock inicial 5
const CARPETA_IMG = "imagenes Juyutsu Kaisen";
const personajesPool = [
    new Personaje("yuji", "Yuji Itadori", "Estudiante", "Comun", "Golpes fisicos reforzados con energia maldita y Destello Negro.", `${CARPETA_IMG}/Yuji itadori.png`, PRECIO_PERSONAJE, 5),
    new Personaje("megumi-estudiante", "Megumi Fushiguro (Estudiante)", "Estudiante", "Comun", "Formacion tactica inicial en combate cuerpo a cuerpo.", `${CARPETA_IMG}/Fushiguro Megumi.png`, PRECIO_PERSONAJE, 5),
    new Personaje("nobara", "Nobara Kugisaki", "Grado 3", "Raro", "Tecnica de Muneco de Paja con clavos y martillo.", `${CARPETA_IMG}/Nobara Kugisaki.png`, PRECIO_PERSONAJE, 5),
    new Personaje("megumi-sombras", "Megumi Fushiguro (Sombras)", "Grado 2", "Raro", "Invocacion de Shikigamis desde las sombras.", `${CARPETA_IMG}/Fushiguro Megumi sombras.png`, PRECIO_PERSONAJE, 5),
    new Personaje("toge", "Toge Inumaki", "Semi-Grado 1", "Raro", "Discurso maldito para detener maldiciones al instante.", `${CARPETA_IMG}/Toge Inumaki.png`, PRECIO_PERSONAJE, 5),
    new Personaje("panda", "Panda", "Semi-Grado 2", "Raro", "Mutacion con nucleos de combate adaptables.", `${CARPETA_IMG}/Panda.png`, PRECIO_PERSONAJE, 5),
    new Personaje("gojo", "Satoru Gojo", "Hechicero Especial", "Especial", "Dominio del Infinito y control absoluto del espacio.", `${CARPETA_IMG}/Satoru Gojo.png`, PRECIO_PERSONAJE, 5),
    new Personaje("maki", "Maki Zenin", "Estudiante", "Comun", "Reflejos sobrehumanos y maestria con armas malditas.", `${CARPETA_IMG}/Zenin Maki.png`, PRECIO_PERSONAJE, 5),
    new Personaje("sukuna", "Sukuna", "Rey de las Maldiciones", "Especial", "Cortes devastadores de altisima potencia.", `${CARPETA_IMG}/Ryomen Sukuna.png`, PRECIO_PERSONAJE, 5),
    new Personaje("nanami", "Kento Nanami", "Grado 1", "Especial", "Tecnica de Proporcion con golpes criticos precisos.", `${CARPETA_IMG}/Kento Nanami.png`, PRECIO_PERSONAJE, 5)
];

// Referencias del DOM
const contenedorCatalogo = document.getElementById("catalogo-personajes");
const saldoElemento = document.getElementById("saldo-kaisen");
const equipoElemento = document.getElementById("cantidad-equipo");
const gradosElemento = document.getElementById("conteo-grados");
const mensajeEvento = document.getElementById("mensaje-evento");

const btnGachaDiario = document.getElementById("btn-gacha-diario");
const btnVerEquipo = document.getElementById("btn-ver-equipo");
const btnBuscarHos = document.getElementById("btn-buscar-hos");
const btnReporteHos = document.getElementById("btn-reporte-hos");
const btnExorcismoA = document.getElementById("btn-exorcismo-a");
const btnExorcismoB = document.getElementById("btn-exorcismo-b");
const btnExorcismoC = document.getElementById("btn-exorcismo-c");

const reqAElemento = document.getElementById("req-a");
const reqBElemento = document.getElementById("req-b");
const reqCElemento = document.getElementById("req-c");

// Cuenta personajes del usuario por clase
function contarPorGrado(rarezaObjetivo) {
    return inventarioUsuario.filter((personaje) => personaje.rareza === rarezaObjetivo).length;
}

// Actualiza HUD, requisitos y habilitacion de botones de compra y exorcismo
function actualizarHUD() {
    const comunes = contarPorGrado("Comun");
    const raros = contarPorGrado("Raro");
    const especiales = contarPorGrado("Especial");
    const tienePersonajes = inventarioUsuario.length > 0;

    saldoElemento.textContent = saldoKaisen;
    equipoElemento.textContent = inventarioUsuario.length;
    gradosElemento.textContent = `${comunes} / ${raros} / ${especiales}`;

    reqAElemento.textContent = `A · Comun: ${comunes}/2 necesarios (+1 kaisen)${exorcismosRealizadosHoy.A ? " · Hecho hoy" : ""}`;
    reqBElemento.textContent = `B · Raro: ${raros}/1 necesario (+2 kaisen)${exorcismosRealizadosHoy.B ? " · Hecho hoy" : ""}`;
    reqCElemento.textContent = `C · Especial: ${especiales}/1 necesario (+3 kaisen)${exorcismosRealizadosHoy.C ? " · Hecho hoy" : ""}`;

    btnExorcismoA.disabled = !tienePersonajes || exorcismosRealizadosHoy.A || comunes < RECOMPENSAS_GRADO.A.minimoRequerido;
    btnExorcismoB.disabled = !tienePersonajes || exorcismosRealizadosHoy.B || raros < RECOMPENSAS_GRADO.B.minimoRequerido;
    btnExorcismoC.disabled = !tienePersonajes || exorcismosRealizadosHoy.C || especiales < RECOMPENSAS_GRADO.C.minimoRequerido;

    const botonesCompra = document.querySelectorAll("[data-comprar-id]");
    for (const boton of botonesCompra) {
        const personaje = personajesPool.find((p) => p.id === boton.dataset.comprarId);
        if (!personaje) continue;
        boton.disabled = personaje.stock <= 0 || saldoKaisen < personaje.precio;
    }
}

// Renderiza las tarjetas de la tienda en el index
function renderizarCatalogo() {
    contenedorCatalogo.innerHTML = "";

    for (const personaje of personajesPool) {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjeta";

        tarjeta.innerHTML = `
            <img src="${personaje.imagen}" alt="${personaje.nombre}" onerror="this.style.opacity='0.25'">
            <div class="tarjeta-cuerpo">
                <span class="rareza">${personaje.rareza} · ${personaje.rol}</span>
                <h3>${personaje.nombre}</h3>
                <p class="descripcion">${personaje.descripcion}</p>
                <div class="meta">
                    <span>Precio: ${personaje.precio} kaisen</span>
                    <span id="stock-${personaje.id}">Stock: ${personaje.stock}</span>
                </div>
                <button type="button" class="btn-comprar" data-comprar-id="${personaje.id}">
                    Comprar (${personaje.precio} kaisen)
                </button>
            </div>
        `;

        const botonComprar = tarjeta.querySelector("[data-comprar-id]");
        botonComprar.addEventListener("click", () => comprarPersonaje(personaje.id));

        contenedorCatalogo.appendChild(tarjeta);
    }

    actualizarHUD();
}

// Compra un personaje con kaisen, descuenta stock y lo suma al inventario del usuario
function comprarPersonaje(idPersonaje) {
    const personaje = personajesPool.find((p) => p.id === idPersonaje);
    if (!personaje) return;

    if (saldoKaisen < personaje.precio) {
        mensajeEvento.textContent = `No te alcanzan los kaisen para ${personaje.nombre}.`;
        return;
    }

    if (!personaje.consumirStock()) {
        mensajeEvento.textContent = `No queda stock de ${personaje.nombre}.`;
        return;
    }

    saldoKaisen -= personaje.precio;
    inventarioUsuario.push(personaje);

    document.getElementById(`stock-${personaje.id}`).textContent = `Stock: ${personaje.stock}`;
    mensajeEvento.textContent = `Compraste a ${personaje.nombre} (${personaje.rareza}) por ${personaje.precio} kaisen.`;
    console.log(`[COMPRA] ${personaje.obtenerEstado()} | Saldo: ${saldoKaisen}`);
    actualizarHUD();
}

// Ejecuta un exorcismo diario por grado (A, B o C) con validaciones estrictas
function ejecutarExorcismoGrado(grado) {
    const config = RECOMPENSAS_GRADO[grado];
    if (!config) return;

    if (inventarioUsuario.length === 0) {
        mensajeEvento.textContent = "No podes exorcizar sin personajes. Hace tu tirada diaria gacha o compra uno en la tienda.";
        return;
    }

    if (exorcismosRealizadosHoy[grado]) {
        mensajeEvento.textContent = `Ya realizaste el exorcismo ${config.etiqueta} por hoy.`;
        return;
    }

    const cantidadGrado = contarPorGrado(config.clave);
    if (cantidadGrado < config.minimoRequerido) {
        mensajeEvento.textContent = `Para el exorcismo ${config.etiqueta} necesitas al menos ${config.minimoRequerido} personaje(s) de ese grado (tenes ${cantidadGrado}).`;
        return;
    }

    exorcismosRealizadosHoy[grado] = true;
    saldoKaisen += config.regalo;

    mensajeEvento.textContent = `Exorcismo ${config.etiqueta} completado en ${config.zona}. Ganaste +${config.regalo} kaisen (Saldo: ${saldoKaisen}).`;
    console.log(`[EXORCISMO ${grado}] +${config.regalo} kaisen | Saldo: ${saldoKaisen}`);
    actualizarHUD();
}

// Funcion flecha para calcular intentos restantes en la tirada diaria gacha
const calcularIntentosRestantes = (actuales, maximos) => maximos - actuales;

// Tirada diaria gacha (conserva el flujo original y suma al equipo si hay stock)
function iniciarTiradaDiariaGacha() {
    const maxIntentos = 3;
    let intentos = 0;
    let resumen = "";

    alert("Tirada diaria Gacha: tenes hasta 3 intentos. Lo que salga se suma a tu equipo si hay stock.");

    while (intentos < maxIntentos) {
        const restantes = calcularIntentosRestantes(intentos, maxIntentos);
        const opcion = prompt(
            `Intento ${intentos + 1} de ${maxIntentos} (Te quedan ${restantes} intentos)\n` +
            "Presiona Aceptar para tirar o Cancelar para salir."
        );

        if (opcion === null) {
            console.log("[GACHA] Usuario salio de la tirada diaria.");
            break;
        }

        const indice = Math.floor(Math.random() * personajesPool.length);
        const personaje = personajesPool[indice];
        intentos++;

        if (personaje.consumirStock()) {
            inventarioUsuario.push(personaje);
            document.getElementById(`stock-${personaje.id}`).textContent = `Stock: ${personaje.stock}`;
            alert(`Obtuviste a ${personaje.nombre} (${personaje.rareza}) y se sumo a tu equipo.`);
            resumen += `\nIntento ${intentos}: ${personaje.nombre} [${personaje.rareza}] (Agregado al equipo)`;
        } else {
            alert(`Salio ${personaje.nombre}, pero ya no tiene stock disponible.`);
            resumen += `\nIntento ${intentos}: ${personaje.nombre} (Sin stock)`;
        }
    }

    console.log("=== RESUMEN TIRADA DIARIA GACHA ===" + resumen);
    mensajeEvento.textContent = "Tirada diaria gacha finalizada. Revisa tu equipo actualizado y los exorcismos disponibles.";
    actualizarHUD();
}

// Pre-entrega 6: Funciones de orden superior (find, filter, map, reduce)
function buscarPersonajePorCriterio(termino) {
    const consulta = termino.trim().toLowerCase();
    return personajesPool.find(
        (personaje) =>
            personaje.id.toLowerCase() === consulta ||
            personaje.nombre.toLowerCase().includes(consulta)
    );
}

function filtrarPersonajes(criterio) {
    if (criterio === "disponibles") {
        return personajesPool.filter((personaje) => personaje.stock > 0);
    }
    return personajesPool.filter(
        (personaje) => personaje.rareza.toLowerCase() === criterio.toLowerCase()
    );
}

function obtenerReporteCatalogo() {
    const fichasResumen = personajesPool.map((personaje) => ({
        id: personaje.id,
        nombre: personaje.nombre,
        rareza: personaje.rareza,
        stock: personaje.stock,
        valorStockKaisen: personaje.precio * personaje.stock
    }));

    const valorTotalStockKaisen = fichasResumen.reduce(
        (acumulador, item) => acumulador + item.valorStockKaisen,
        0
    );

    const costoTotalInventarioUsuario = inventarioUsuario.reduce(
        (acumulador, personaje) => acumulador + personaje.precio,
        0
    );

    return {
        fichasResumen,
        valorTotalStockKaisen,
        costoTotalInventarioUsuario
    };
}

function consultarCatalogoConPrompt() {
    const entrada = prompt(
        "Ingresa un ID o nombre para buscar (ej: gojo, yuji) o escribe 'disponibles', 'Comun', 'Raro' o 'Especial':"
    );

    if (entrada === null || entrada.trim() === "") {
        console.log("[HOS] Consulta cancelada o vacia.");
        return;
    }

    const limpio = entrada.trim().toLowerCase();

    if (["disponibles", "comun", "raro", "especial"].includes(limpio)) {
        const filtrados = filtrarPersonajes(limpio);
        const nombres = filtrados.map((p) => `${p.nombre} (stock: ${p.stock})`);
        console.log(`[FILTER - ${limpio}]`, nombres);
        mensajeEvento.textContent = `Filtro "${limpio}": ${filtrados.length} personaje(s) encontrados (ver detalle en consola).`;
    } else {
        const encontrado = buscarPersonajePorCriterio(limpio);
        console.log("[FIND]", encontrado || "No encontrado");
        mensajeEvento.textContent = encontrado
            ? `Encontrado: ${encontrado.obtenerEstado()}`
            : `No se encontro ningun personaje para "${entrada}".`;
    }

    const reporte = obtenerReporteCatalogo();
    console.log("[MAP - Resumen pool]", reporte.fichasResumen);
    console.log(
        `[REDUCE] Valor total en stock: ${reporte.valorTotalStockKaisen} kaisen | Valor de tu equipo: ${reporte.costoTotalInventarioUsuario} kaisen`
    );
}

// Muestra inventario en consola
function mostrarEquipoEnConsola() {
    console.log("=== EQUIPO DEL USUARIO ===");
    if (inventarioUsuario.length === 0) {
        console.log("Equipo vacio.");
    } else {
        inventarioUsuario.forEach((p, idx) => {
            console.log(`${idx + 1}. ${p.nombre} [${p.rareza}]`);
        });
    }
    console.log(`Saldo kaisen: ${saldoKaisen}`);
}

// Eventos
btnGachaDiario?.addEventListener("click", iniciarTiradaDiariaGacha);
btnVerEquipo?.addEventListener("click", mostrarEquipoEnConsola);
btnBuscarHos?.addEventListener("click", consultarCatalogoConPrompt);
btnReporteHos?.addEventListener("click", () => {
    const reporte = obtenerReporteCatalogo();
    console.table(reporte.fichasResumen);
    console.log(
        `Valor total del stock: ${reporte.valorTotalStockKaisen} kaisen | Tu equipo suma: ${reporte.costoTotalInventarioUsuario} kaisen`
    );
});
btnExorcismoA?.addEventListener("click", () => ejecutarExorcismoGrado("A"));
btnExorcismoB?.addEventListener("click", () => ejecutarExorcismoGrado("B"));
btnExorcismoC?.addEventListener("click", () => ejecutarExorcismoGrado("C"));

renderizarCatalogo();