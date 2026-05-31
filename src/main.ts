// Sistema de reservas de asientos de cine
// Reglas de representación:
// 0 = asiento libre
// 1 = asiento ocupado

const FILAS = 8;
const COLUMNAS = 10;

type Sala = number[][];

// Crea una sala de 8x10 con todos los asientos libres (0).
function crearSala(): Sala {
  const sala: Sala = [];

  for (let fila = 0; fila < FILAS; fila++) {
    const filaAsientos: number[] = [];

    for (let columna = 0; columna < COLUMNAS; columna++) {
      filaAsientos.push(0);
    }

    sala.push(filaAsientos);
  }

  return sala;
}

// Muestra la sala en consola con numeración de filas/columnas.
// L = libre, X = ocupado
function mostrarSala(sala: Sala): void {
  console.log("    C1 C2 C3 C4 C5 C6 C7 C8 C9 C10");

  for (let fila = 0; fila < FILAS; fila++) {
    let linea = "F" + (fila + 1).toString().padStart(2, "0") + " ";

    for (let columna = 0; columna < COLUMNAS; columna++) {
      if (sala[fila][columna] === 0) {
        linea += " L ";
      } else {
        linea += " X ";
      }
    }

    console.log(linea);
  }
}

// Valida una posición recibida en formato humano (fila 1-8, columna 1-10).
function esPosicionValida(fila: number, columna: number): boolean {
  if (fila < 1 || fila > FILAS) {
    return false;
  }

  if (columna < 1 || columna > COLUMNAS) {
    return false;
  }

  return true;
}

// Intenta reservar un asiento.
// Si la posición existe y está libre, cambia 0 -> 1.
function reservarAsiento(sala: Sala, fila: number, columna: number): string {
  if (!esPosicionValida(fila, columna)) {
    return "Error: la posición indicada no existe en la sala.";
  }

  const filaIndice = fila - 1;
  const columnaIndice = columna - 1;

  if (sala[filaIndice][columnaIndice] === 1) {
    return "Error: el asiento ya está ocupado.";
  }

  sala[filaIndice][columnaIndice] = 1;
  return "Reserva exitosa: asiento reservado correctamente.";
}

// Recorre toda la sala y devuelve:
// [asientosOcupados, asientosDisponibles]
function contarAsientos(sala: Sala): [number, number] {
  let ocupados = 0;
  let disponibles = 0;

  for (let fila = 0; fila < FILAS; fila++) {
    for (let columna = 0; columna < COLUMNAS; columna++) {
      if (sala[fila][columna] === 1) {
        ocupados++;
      } else {
        disponibles++;
      }
    }
  }

  return [ocupados, disponibles];
}

// Busca dos asientos libres consecutivos horizontalmente.
// Devuelve el primer par encontrado en formato de texto.
function buscarAsientosContiguos(sala: Sala): string {
  for (let fila = 0; fila < FILAS; fila++) {
    for (let columna = 0; columna < COLUMNAS - 1; columna++) {
      if (sala[fila][columna] === 0 && sala[fila][columna + 1] === 0) {
        const filaHumana = fila + 1;
        const columna1Humana = columna + 1;
        const columna2Humana = columna + 2;

        return (
          "Primer par contiguo libre encontrado en " +
          "fila " +
          filaHumana +
          ", columnas " +
          columna1Humana +
          " y " +
          columna2Humana +
          "."
        );
      }
    }
  }

  return "No hay asientos contiguos libres disponibles.";
}

// Imprime un conteo legible para cualquier estado de la sala.
function imprimirConteo(sala: Sala): void {
  const [ocupados, disponibles] = contarAsientos(sala);
  console.log("Asientos ocupados: " + ocupados);
  console.log("Asientos disponibles: " + disponibles);
}

// Marca toda la sala como ocupada.
function ocuparTodaLaSala(sala: Sala): void {
  for (let fila = 0; fila < FILAS; fila++) {
    for (let columna = 0; columna < COLUMNAS; columna++) {
      sala[fila][columna] = 1;
    }
  }
}

// ------------------------------------------------------------
// PRUEBAS OBLIGATORIAS
// ------------------------------------------------------------

console.log("\n===== ESCENARIO 1: Sala vacía =====");
const salaVacia = crearSala();
mostrarSala(salaVacia);
imprimirConteo(salaVacia);
console.log(buscarAsientosContiguos(salaVacia));

console.log("\n===== ESCENARIO 2: Reserva exitosa =====");
console.log("Intento de reserva en F3, C4");
console.log(reservarAsiento(salaVacia, 3, 4));
mostrarSala(salaVacia);
imprimirConteo(salaVacia);

console.log("\n===== ESCENARIO 3: Intento de reservar asiento ocupado =====");
console.log("Segundo intento sobre F3, C4");
console.log(reservarAsiento(salaVacia, 3, 4));
mostrarSala(salaVacia);
imprimirConteo(salaVacia);

console.log("\n===== ESCENARIO 4: Sala parcialmente ocupada =====");
const salaParcial = crearSala();
console.log(reservarAsiento(salaParcial, 1, 1));
console.log(reservarAsiento(salaParcial, 1, 2));
console.log(reservarAsiento(salaParcial, 2, 5));
console.log(reservarAsiento(salaParcial, 4, 7));
console.log(reservarAsiento(salaParcial, 8, 10));
mostrarSala(salaParcial);
imprimirConteo(salaParcial);

console.log("\n===== ESCENARIO 5: Búsqueda de asientos contiguos disponibles =====");
console.log(buscarAsientosContiguos(salaParcial));

console.log("\n===== ESCENARIO 6: Sala casi llena con asientos sueltos =====");
const salaCasiLlena = crearSala();
ocuparTodaLaSala(salaCasiLlena);

// Dejamos asientos sueltos (no contiguos horizontalmente).
salaCasiLlena[0][0] = 0;
salaCasiLlena[1][2] = 0;
salaCasiLlena[2][4] = 0;
salaCasiLlena[3][6] = 0;
salaCasiLlena[4][8] = 0;

mostrarSala(salaCasiLlena);
imprimirConteo(salaCasiLlena);
console.log(buscarAsientosContiguos(salaCasiLlena));

console.log("\n===== ESCENARIO 7: Sala completamente llena =====");
const salaLlena = crearSala();
ocuparTodaLaSala(salaLlena);
mostrarSala(salaLlena);
imprimirConteo(salaLlena);
console.log(buscarAsientosContiguos(salaLlena));

console.log("\n===== ESCENARIO 8: Conteo en todos los escenarios =====");
console.log("Conteo salaVacia (tras reservas de escenarios 2 y 3):");
imprimirConteo(salaVacia);
console.log("Conteo salaParcial:");
imprimirConteo(salaParcial);
console.log("Conteo salaCasiLlena:");
imprimirConteo(salaCasiLlena);
console.log("Conteo salaLlena:");
imprimirConteo(salaLlena);

export {};
