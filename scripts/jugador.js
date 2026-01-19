export default class jugador {
    // constructor que crea un nuevo jugador
    constructor(nombre, avatar, ataque = 0, defensa = 0, vida = 100) {
        this.nombre = nombre; 
        this.avatar = avatar; 
        this.puntos = 0; 
        this.inventario = []; 
        this.vida = vida; 
        this.vidaMaxima = vida;
        this.ataqueBase = ataque;
        this.defensaBase = defensa;
        this.dinero = 100000; // nueva propiedad
    }

    // metodo para añadir un producto al inventario
    aniadirProducto(producto) {
        // clonamos el producto para no modificar el original
        this.inventario.push(producto.clonar());
    }

    // metodo para sumar puntos al jugador
    sumarPuntos(punto) {
        this.puntos = this.puntos + punto;
    }

    // metodo para sumar dinero al jugador
    sumarDinero(cantidad) {
        this.dinero = this.dinero + cantidad;
    }

    // metodo para restar dinero al jugador
    restarDinero(cantidad) {
        if (this.dinero >= cantidad) {
            this.dinero = this.dinero - cantidad;
            return true;
        }
        return false;
    }

    // calcula el ataque total sumando el bonus de las armas
    ataqueTotal() {
        let ataque = this.ataqueBase; 
        
        for (let i = 0; i < this.inventario.length; i++) {
            // si es un arma, sumamos su bonus
            if (this.inventario[i].tipo === "Arma") {
                ataque = ataque + this.inventario[i].bonus;
            }
        }
        
        return ataque;
    }

    // calcula la defensa total sumando el bonus de las armaduras
    defensaTotal() {
        let defensa = this.defensaBase;
        
        for (let i = 0; i < this.inventario.length; i++) {
            // si es una armadura, sumamos su bonus
            if (this.inventario[i].tipo === "Armadura") {
                defensa = defensa + this.inventario[i].bonus;
            }
        }
        
        return defensa;
    }

    // calcula la vida total sumando el bonus de los consumibles
    vidaTotal() {
        let vidaTotal = this.vida;
        
        for (let i = 0; i < this.inventario.length; i++) {
            // si es un consumible, sumamos su bonus
            if (this.inventario[i].tipo === "Consumible") {
                vidaTotal = vidaTotal + this.inventario[i].bonus;
            }
        }
        
        return vidaTotal;
    }
}
