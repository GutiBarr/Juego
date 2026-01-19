import producto from "../scripts/producto.js";

// lista de productos disponibles en el mercado
export const mercadoProductos = [
    new producto("Pistola de plasma", "imagenes/objetos/pistolaplasma.png", 5000, "Rara", "Arma", 15),
    new producto("Armadura acero", "imagenes/objetos/armaduraacero.png", 3500, "Comun", "Armadura", 10),
    new producto("Mejora de vida", "imagenes/objetos/mejoravida.png", 4000, "Epica", "Consumible", 25)
];

// funcion para filtrar productos segun su rareza
export function filtrarProductos(rareza) {
    const resultado = [];
    
    for (let i = 0; i < mercadoProductos.length; i++) {
        // si la rareza coincide, lo añadimos al resultado
        if (mercadoProductos[i].rareza === rareza) {
            resultado.push(mercadoProductos[i]);
        }
    }
    
    return resultado;
}

// funcion para aplicar descuentos a los productos
export function aplicarDescuento(opciones) {
    const { tipo, rareza, descuento = 0 } = opciones;

    const resultado = [];

    for (let i = 0; i < mercadoProductos.length; i++) {
        const productoActual = mercadoProductos[i];
        
        const coincideTipo = !tipo || productoActual.tipo === tipo;
        const coincideRareza = !rareza || productoActual.rareza === rareza;

        if (coincideTipo && coincideRareza) {
            resultado.push(productoActual.aplicarDescuento(descuento));
        }
    }

    return resultado;
}

// funcion para buscar un producto por su nombre
export function buscarProducto(nombre) {
    for (let i = 0; i < mercadoProductos.length; i++) {
        // si encontramos el nombre devolvemos el producto
        if (mercadoProductos[i].nombre === nombre) {
            return mercadoProductos[i];
        }
    }
    
    return null;
}
