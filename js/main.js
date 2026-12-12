
class Personaje {
    constructor(nombre, rol, rareza, stock) {
        this.nombre = nombre;
        this.rol = rol;
        this.rareza = rareza;
        this.stock = stock;
    }

    consumirStock() {
        if (this.stock > 0) {
            this.stock -= 1;
            return true;
        }
        return false;
    }

    calcularPorcentajeStock(stockTotal) {
        if (stockTotal <= 0) {
            return 0;
        }
        return ((this.stock / stockTotal) * 100).toFixed(1);
    }

    obtenerEstado() {
        return (
            this.nombre +
            " (" +
            this.rol +
            " - " +
            this.rareza +
            ") | Stock de " +
            this.nombre +
            ": " +
            this.stock
        );
    }
}

const calcularIntentosRestantes = (actuales, maximos) => maximos - actuales;


function pedirIntento(restantes, actual, maximo) {
    let opcion = prompt(
        "Intento " + actual + " de " + maximo + " (Te quedan " + restantes + " intentos)\n\n" +
        "Presiona 'Aceptar' para tirar el Gacha aleatorio (o 'Cancelar' para salir)."
    );

    if (opcion === null) {
        return null;
    }

    return opcion;
}


function tirarGacha(pool) {
    let numeroAleatorio = Math.floor(Math.random() * pool.length);
    return pool[numeroAleatorio];
}


function mostrarResultado(personaje, intentosActuales, maximo) {
    const pudoInvocar = personaje.consumirStock();

    console.log("---------------------------------------");
    console.log("Invocacion procesada!");
    console.log("Resultado -> " + personaje.obtenerEstado());
    if (pudoInvocar) {
        alert("Felicidades! Obtuviste a: " + personaje.obtenerEstado());
    } else {
        alert("El personaje " + personaje.nombre + " ya no tiene stock disponible (Stock de " + personaje.nombre + ": " + personaje.stock + ").");
    }
    console.log("Intentos realizados " + intentosActuales + " de " + maximo);
    console.log("---------------------------------------");
}


function listarPool(lista) {
    let stockTotal = 0;
    for (const personaje of lista) {
        stockTotal += personaje.stock;
    }

    console.log("--- POOL DE PERSONAJES Y STOCK POR PERSONAJE ---");
    for (const personaje of lista) {
        const porcentaje = personaje.calcularPorcentajeStock(stockTotal);
        console.log(personaje.obtenerEstado() + " (" + porcentaje + "% del stock total)");
    }
    console.log("Total de personajes en el pool: " + lista.length + " | Stock total acumulado: " + stockTotal);
}


function iniciarSimulador() {
    alert("Bienvenido al simulador de invocaciones de Jujutsu Kaisen.");


    const pYuji = new Personaje("Yuji Itadori", "Estudiante", "Comun", 5);
    const pGojo = new Personaje("Satoru Gojo", "Hechicero Especial", "Legendario", 2);
    const pNobara = new Personaje("Nobara Kugisaki", "Maldicion de Sangre", "Raro", 4);
    const pMegumiSombra = new Personaje("Megumi Fushiguro", "Maldicion de sombras", "Raro", 3);
    const pMegumiEst = new Personaje("Megumi Fushiguro", "Estudiante", "Comun", 5);
    const pMaki = new Personaje("Maki Zenin", "Hechicera Especial", "Legendario", 2);
    const pToge = new Personaje("Toge Inumaki", "Maldicion de palabras", "Raro", 3);
    const pPanda = new Personaje("Panda", "Maldicion de osos", "Raro", 4);
    const pSukuna = new Personaje("Sukuna", "Rey de las Maldiciones", "Legendario", 1);
    const pNanami = new Personaje("Kento Nanami", "Hechicero Especial", "Legendario", 3);


    console.log("--- PRUEBA DIRECTA DE METODO EN OBJETO ---");
    console.log("Antes -> " + pGojo.obtenerEstado());
    pGojo.consumirStock();
    console.log("Despues de consumirStock() -> " + pGojo.obtenerEstado());

    const personajesPool = [
        pYuji,
        pGojo,
        pNobara,
        pMegumiSombra,
        pMegumiEst,
        pMaki,
        pToge,
        pPanda,
        pSukuna,
        pNanami
    ];

    console.log("--- CONFIGURACION INICIAL DEL POOL GACHA ---");
    const pGeto = new Personaje("Suguru Geto", "Hechicero Especial", "Legendario", 2);
    const pTodo = new Personaje("Aoi Todo", "Grado 1", "Raro", 4);

    personajesPool.push(pGeto);
    personajesPool.unshift(pTodo);
    const personajeEliminado = personajesPool.pop();
    console.log("Se ha eliminado el elemento: " + personajeEliminado.obtenerEstado());


    let personajeBuscado = prompt("¿Que personaje deseas buscar en el pool actual?");
    if (personajeBuscado !== null) {
        const nombresEnPool = personajesPool.map((personaje) => personaje.nombre);
        if (nombresEnPool.includes(personajeBuscado)) {
            let posicion = nombresEnPool.indexOf(personajeBuscado);
            console.log("El personaje '" + personajeBuscado + "' esta en el pool, en la posicion " + posicion);
        } else {
            console.log("El personaje '" + personajeBuscado + "' no se encuentra en el pool actual.");
        }
    }


    const pMiwa = new Personaje("Kasumi Miwa", "Estudiante", "Comun", 5);
    personajesPool.splice(2, 1, pMiwa);
    console.log("Se ha actualizado el pool mediante splice.");

    listarPool(personajesPool);

    const maxIntentos = 3;
    let intentos = 0;
    let resumenInvocaciones = "";
    let canceloSimulador = false;

    console.log("BIENVENIDO AL SISTEMA GACHA DE INVOCACIONES ===");

    while (intentos < maxIntentos) {
        let restantes = calcularIntentosRestantes(intentos, maxIntentos);
        let opcion = pedirIntento(restantes, intentos + 1, maxIntentos);

        if (opcion === null) {
            console.log("El usuario decidio salir del simulador.");
            canceloSimulador = true;
            break;
        }

        let personajeObtenido = tirarGacha(personajesPool);
        intentos++;
        mostrarResultado(personajeObtenido, intentos, maxIntentos);

        resumenInvocaciones = resumenInvocaciones + "\nIntento " + intentos + ": " + personajeObtenido.obtenerEstado();
    }


    console.log("=======================================");
    console.log("RESUMEN FINAL DE TUS INVOCACIONES GACHA:");
    console.log(resumenInvocaciones);
    console.log("=======================================");

    if (canceloSimulador) {
        console.log("El usuario salio antes de completar el limite de intentos.");
        alert("Saliste del simulador antes de completar los intentos.");
    } else {
        console.log("El usuario alcanzo el limite de intentos.");
        console.log("Has llegado al limite de intentos. Vuelve manana.");
        alert("Has llegado al limite diario de intentos. Vuelve manana!");
    }
}