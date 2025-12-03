import enemigo from './enemigo.js';

// clase jefe que hereda de enemigo
export default class jefe extends enemigo {
    // constructor que crea un nuevo jefe
    constructor(nombre, avatar, nivelAtaque, puntosVida, ataqueExtra = 1.5) {
        // llamamos al constructor de la clase enemigo
        super(nombre, avatar, nivelAtaque, puntosVida);
        
        // esto hace que los jefes den mas puntos al derrotarlos
        this.ataqueExtra = ataqueExtra;
    }
}
