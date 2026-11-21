alert("Bienvenido al simulador de invocaciones de Jujutsu Kaisen.");

const personajesPool = [
    "Yuji Itadori (Estudiante - Comun)",
    "Satoru Gojo (Hechicero Especial - Legendario)",
    "Nobara Kugisaki (Maldicion de Sangre - Raro)",
    "Megumi Fushiguro (Maldicion de sombras - Raro)",
    "Megumi Fushiguro (Estudiante - Comun)",
    "Maki Zenin (Hechicera Especial - Legendario)",
    "Toge Inumaki (Maldicion de palabras - Raro)",
    "Panda (Maldicion de osos - Raro)",
    "Sukuna (Rey de las Maldiciones - Legendario)",
    "Kento Nanami (Hechicero Especial - Legendario)"
];

console.log("--- CONFIGURACION INICIAL DEL POOL GACHA ---");
personajesPool.push("Suguru Geto (Hechicero Especial - Legendario)");
personajesPool.unshift("Aoi Todo (Grado 1 - Raro)");
const personajeEliminado = personajesPool.pop();
console.log("Se ha eliminado el elemento: " + personajeEliminado);

let personajeBuscado = prompt("¿Que personaje deseas buscar en el pool actual?");
if (personajeBuscado !== null) {
    if (personajesPool.includes(personajeBuscado)) {
        let posicion = personajesPool.indexOf(personajeBuscado);
        console.log("El personaje '" + personajeBuscado + "' esta en el pool, en la posicion " + posicion);
    } else {
        console.log("El personaje '" + personajeBuscado + "' no se encuentra en el pool actual.");
    }
}

personajesPool.splice(2, 1, "Kasumi Miwa (Estudiante - Comun)");
console.log("Se ha actualizado el pool mediante splice.");

function listarPool(lista) {
    console.log("--- POOL DE PERSONAJES DISPONIBLES ---");
    for (const personaje of lista) {
        console.log("Personaje: " + personaje);
    }
    console.log("Total de personajes en el pool: " + lista.length);
}
listarPool(personajesPool);

const maxIntentos = 3;
let intentos = 0;
let resumenInvocaciones = "";
let canceloSimulador = false;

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

function mostrarResultado(personaje, intentosActuales) {
    console.log("---------------------------------------");
    console.log("Invocacion exitosa!");
    console.log("El personaje obtenido es: " + personaje);
    alert("Felicidades! Obtuviste a: " + personaje);
    console.log("Intentos realizados " + intentosActuales + " de " + maxIntentos);
    console.log("---------------------------------------");
}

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
    mostrarResultado(personajeObtenido, intentos);

    resumenInvocaciones = resumenInvocaciones + "\nIntento " + intentos + ": " + personajeObtenido;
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