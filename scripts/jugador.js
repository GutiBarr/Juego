export default class jugador {
    // constructor que crea un nuevo jugador
    constructor(nombre, avatar) {
        this.nombre = nombre; 
        this.avatar = avatar; 
        this.puntos = 0; 
        this.inventario = []; 
        this.vida = 100; 
        this.vidaMaxima = 100;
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

    // calcula el ataque total sumando el bonus de las armas
    ataqueTotal() {
        let ataque = 10; 
        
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
        let defensa = 0;
        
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
