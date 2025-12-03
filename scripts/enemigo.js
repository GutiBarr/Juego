export default class enemigo {
    // constructor que crea un nuevo enemigo
    constructor(nombre, avatar, nivelAtaque, puntosVida) {
        this.nombre = nombre; 
        this.avatar = avatar; 
        this.nivelAtaque = nivelAtaque; 
        this.puntosVida = puntosVida;
    }

    // metodo para que el enemigo reciba daño
    recibirDanio(danioRecibido) {
        this.puntosVida = this.puntosVida - danioRecibido;
        // evita que la vida sea negativa
        if (this.puntosVida < 0) {
            this.puntosVida = 0;
        }
    }

    // metodo para que el enemigo ataque
    atacar(jugador) {
        // calculamos el daño restando la defensa del jugador
        var danio = this.nivelAtaque - jugador.defensaTotal();
        // solo hace daño si es positivo
        if (danio > 0) {
            jugador.vida = jugador.vida - danio;
        }
    }
}
