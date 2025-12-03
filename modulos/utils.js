// genera un numero aleatorio entre min y max
export function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// devuelve un elemento aleatorio de un array
export function elementoAleatorio(array) {
    // obtenemos un indice aleatorio
    const indice = numeroAleatorio(0, array.length - 1);
    // devolvemos el elemento en ese indice
    return array[indice];
}
