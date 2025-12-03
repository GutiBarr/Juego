export default class producto {
    // constructor que crea un nuevo producto
    constructor(nombre, imagen, precio, rareza, tipo, bonus) {
        this.nombre = nombre;
        this.imagen = imagen; 
        this.precio = precio; 
        this.rareza = rareza;
        this.tipo = tipo; 
        this.bonus = bonus;
    }

    // metodo para mostrar la informacion del producto en texto
    formatearAtributo() {
        // convertimos el precio
        const precioEuros = (this.precio / 100).toFixed(2);
        return this.nombre + " - " + precioEuros + "€ - Tipo: " + this.tipo + " - Bonus: " + this.bonus;
    }

    // metodo que crea una copia del producto con descuento aplicado
    aplicarDescuento(descuento) {
        // calculamos el nuevo precio con el descuento
        const nuevoPrecio = Math.round(this.precio * (1 - descuento / 100));
        // devolvemos un nuevo producto con el nuevo precio
        return new producto(
            this.nombre,
            this.imagen,
            nuevoPrecio,
            this.rareza,
            this.tipo,
            this.bonus
        );
    }

    // metodo que crea una copia exacta del producto
    clonar() {
        return new producto(
            this.nombre,
            this.imagen,
            this.precio,
            this.rareza,
            this.tipo,
            this.bonus
        );
    }
}
