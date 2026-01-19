// importamos todas las clases y funciones que necesitamos
import jugador from '../scripts/jugador.js';
import enemigo from '../scripts/enemigo.js';
import jefe from '../scripts/jefe.js';
import producto from '../scripts/producto.js';
import { combate } from './batalla.js';
import { distinguirJugador, guardarEnRanking, mostrarRankingConsola } from './ranking.js';
import { mercadoProductos, aplicarDescuento, filtrarProductos, buscarProducto } from './mercado.js';
import { elementoAleatorio } from './utils.js';
import { RAREZAS } from './constants.js';

// obtenemos todas las escenas del html
const escenas = document.querySelectorAll('.escena');

// creamos el jugador principal - ahora se crea desde el formulario
let miJugador = null;

// creamos los enemigos del juego
const enemigos = [
    new enemigo("Enemigo 1", "imagenes/personajes/enemigo1.png", 12, 90),
    new jefe("Jefe Final", "imagenes/personajes/enemigo2.png", 15, 120)
];
let enemigoActual = 0; // indice del enemigo actual

// variables para el carrito de compras
const carrito = [];
let productosConDescuento = [];

// funcion para mostrar una escena especifica y ocultar las demas
function mostrarEscena(idEscena) {
    for (let i = 0; i < escenas.length; i++) {
        // ocultamos todas las escenas
        escenas[i].style.display = "none";
    }
    
    // mostramos la escena solicitada
    const escenaAMostrar = document.getElementById(idEscena);
    if (escenaAMostrar) {
        escenaAMostrar.style.display = "block";
    }
}

// funcion para actualizar visualmente el inventario en pantalla
function actualizarInventarioVisual(escenaSelector) {
    // buscamos el div del inventario en la escena
    const invDiv = document.querySelector(escenaSelector + ' .inventario');
    if (!invDiv) {
        return;
    }
    
    // obtenemos todos los espacios del inventario
    const espacios = invDiv.querySelectorAll('.espacio');

    for (let j = 0; j < espacios.length; j++) {
        espacios[j].innerHTML = ""; // limpiamos el espacio
        
        // si hay un producto en esa posicion del inventario
        if (miJugador.inventario[j]) {
            const prod = miJugador.inventario[j];
            // creamos una imagen para mostrarlo
            const img = document.createElement('img');
            img.src = prod.imagen; 
            img.alt = prod.nombre;
            img.style.width = "100%"; 
            img.style.height = "auto";
            espacios[j].appendChild(img);
        }
    }
}

// funcion para actualizar el carrito de compras en pantalla
function actualizarCarrito() {
    const divCarrito = document.querySelector('.carrito');
    divCarrito.innerHTML = ""; // limpiamos el carrito
    
    // añadimos cada producto del carrito
    for (let i = 0; i < carrito.length; i++) {
        const div = document.createElement('div');
        div.className = "card";
        div.textContent = carrito[i].formatearAtributo();
        divCarrito.appendChild(div);
    }
}

// funcion que inicializa el mercado con productos y descuentos aleatorios
function inicializarMercado() {
    // array con todas las rarezas posibles
    const rarezasArray = [RAREZAS.COMUN, RAREZAS.RARA, RAREZAS.EPICA];
    // elegimos una rareza aleatoria para el descuento
    const rarezaDescuento = elementoAleatorio(rarezasArray);
    
    // aplicamos 20% de descuento a los productos de esa rareza
    productosConDescuento = aplicarDescuento({
        rareza: rarezaDescuento,
        descuento: 20
    });

    // cambiamos el titulo del mercado para mostrar la oferta
    const tituloMercado = document.querySelector('#escena-2 h1');
    tituloMercado.textContent = "Mercado - ¡20% en productos " + rarezaDescuento + "!";

    // actualizamos los precios en pantalla de los productos con descuento
    const productosCarrito = document.querySelectorAll('.producto');
    for (let i = 0; i < productosCarrito.length; i++) {
        const nombreProducto = productosCarrito[i].querySelector('h3').textContent;
        
        // buscamos si este producto tiene descuento
        for (let j = 0; j < productosConDescuento.length; j++) {
            if (productosConDescuento[j].nombre === nombreProducto) {
                // actualizamos el precio y lo marcamos como oferta
                const precioP = productosCarrito[i].querySelectorAll('p')[1];
                const precioFormateado = (productosConDescuento[j].precio / 100).toFixed(2);
                precioP.textContent = "Precio: " + precioFormateado + "€ ¡OFERTA!";
                precioP.style.color = "#00ff00";
            }
        }
    }
}

// funcion que muestra un icono de checkmark cuando añades algo al carrito
function mostrarIconoAgregado() {
    const icono = document.createElement('div');
    icono.className = 'icono-agregado';
    icono.textContent = '✓';
    document.body.appendChild(icono);
    
    // lo quitamos despues de 1.5 segundos
    setTimeout(function() {
        icono.remove();
    }, 1500);
}

// funcion que filtra los productos mostrados segun nombre y rareza
function filtrarProductosEnDOM() {
    // obtenemos los valores de los filtros
    const nombreBusqueda = document.getElementById('buscar-nombre').value.toLowerCase().trim();
    const rarezaFiltro = document.getElementById('filtrar-rareza').value;
    
    // obtenemos todos los productos del DOM
    const productosDOM = document.querySelectorAll('.producto');
    
    // si hay filtro de rareza, filtramos los productos
    let productosFiltrados = mercadoProductos;
    if (rarezaFiltro !== "") {
        productosFiltrados = filtrarProductos(rarezaFiltro);
    }
    
    for (let i = 0; i < productosDOM.length; i++) {
        const nombreProducto = productosDOM[i].querySelector('h3').textContent.toLowerCase();
        
        let coincideNombre = true;
        let coincideRareza = true;
        
        // comprobamos si coincide con el nombre buscado
        if (nombreBusqueda !== "") {
            const productoEncontrado = buscarProducto(productosDOM[i].querySelector('h3').textContent);
            if (productoEncontrado) {
                coincideNombre = nombreProducto.indexOf(nombreBusqueda) !== -1;
            } else {
                coincideNombre = false;
            }
        }
        
        // comprobamos si coincide con la rareza filtrada
        if (rarezaFiltro !== "") {
            const nombreActual = productosDOM[i].querySelector('h3').textContent;
            coincideRareza = false;
            
            for (let j = 0; j < productosFiltrados.length; j++) {
                if (productosFiltrados[j].nombre === nombreActual) {
                    coincideRareza = true;
                    break;
                }
            }
        }
        
        // mostramos u ocultamos el producto segun si coincide con los filtros
        if (coincideNombre && coincideRareza) {
            productosDOM[i].classList.remove('oculto');
        } else {
            productosDOM[i].classList.add('oculto');
        }
    }
}

// funcion para limpiar todos los filtros y mostrar todos los productos
function limpiarFiltros() {
    // vaciamos los campos de busqueda
    document.getElementById('buscar-nombre').value = "";
    document.getElementById('filtrar-rareza').value = "";
    
    // mostramos todos los productos
    const productosDOM = document.querySelectorAll('.producto');
    for (let i = 0; i < productosDOM.length; i++) {
        productosDOM[i].classList.remove('oculto');
    }
}

// funcion que configura los eventos del buscador
function configurarBuscador() {
    const btnBuscar = document.getElementById('btn-buscar');
    const btnLimpiar = document.getElementById('btn-limpiar');
    const inputNombre = document.getElementById('buscar-nombre');
    
    // cuando hacen click en buscar, filtramos
    btnBuscar.addEventListener('click', filtrarProductosEnDOM);
    // cuando hacen click en limpiar, quitamos los filtros
    btnLimpiar.addEventListener('click', limpiarFiltros);

    // cuando escriben en el input, filtramos automaticamente
    inputNombre.addEventListener('input', filtrarProductosEnDOM);
    
    // cuando cambian el select de rareza, filtramos
    document.getElementById('filtrar-rareza').addEventListener('change', filtrarProductosEnDOM);
}

// funcion que configura los botones de añadir/retirar productos del mercado
function configurarMercado() {
    const productosCarrito = document.querySelectorAll('.producto');

    for (let i = 0; i < productosCarrito.length; i++) {
        const boton = productosCarrito[i].querySelector('button');

        // cuando hacen click en el boton de un producto
        boton.addEventListener('click', function(event) {
            // obtenemos la informacion del producto
            const productoDiv = event.target.closest('.producto');
            const nombre = productoDiv.querySelector('h3').textContent;
            const precioTexto = productoDiv.querySelectorAll('p')[1].textContent;

            // extraemos el precio del texto (solo los numeros)
            let precio = 0;
            for (let j = 0; j < precioTexto.length; j++) {
                const char = precioTexto[j];
                if (char >= '0' && char <= '9') {
                    precio = precio * 10 + (char - '0');
                }
            }

            // determinamos el tipo de producto segun su bonus
            const bonusTexto = productoDiv.querySelectorAll('p')[0].textContent;
            let tipo;
            if (bonusTexto.indexOf("Ataque") !== -1) {
                tipo = "Arma";
            } else if (bonusTexto.indexOf("Defensa") !== -1) {
                tipo = "Armadura";
            } else {
                tipo = "Consumible";
            }

            // extraemos el bonus del texto (solo los numeros)
            let bonus = 0;
            for (let k = 0; k < bonusTexto.length; k++) {
                const char2 = bonusTexto[k];
                if (char2 >= '0' && char2 <= '9') {
                    bonus = bonus * 10 + (char2 - '0');
                }
            }

            // obtenemos la imagen del producto
            const imgSrc = productoDiv.querySelector('img').src;
            // creamos un nuevo objeto producto
            const productoNuevo = new producto(nombre, imgSrc, precio, "Común", tipo, bonus);

            // comprobamos si el producto ya esta en el carrito
            let existe = null;
            for (let m = 0; m < carrito.length; m++) {
                if (carrito[m].nombre === nombre) {
                    existe = carrito[m];
                    break;
                }
            }

            // si no existe, lo añadimos
            if (existe === null) {
                // verificamos si tiene suficiente dinero
                if (!miJugador.restarDinero(precio)) {
                    alert('¡No tienes suficiente dinero para comprar este producto!');
                    return;
                }
                
                carrito.push(productoNuevo);
                miJugador.aniadirProducto(productoNuevo);
                productoDiv.style.backgroundColor = "rgba(24, 83, 128, 1)";
                productoDiv.classList.add('agregado');
                event.target.textContent = "Retirar";
                
                mostrarIconoAgregado(); // mostramos el icono de confirmacion
            } else {
                // si ya existe, lo quitamos del carrito
                for (let n = 0; n < carrito.length; n++) {
                    if (carrito[n].nombre === nombre) {
                        carrito.splice(n, 1);
                        break;
                    }
                }
                // lo quitamos del inventario del jugador
                for (let p = 0; p < miJugador.inventario.length; p++) {
                    if (miJugador.inventario[p].nombre === nombre) {
                        miJugador.inventario.splice(p, 1);
                        break;
                    }
                }
                
                // devolvemos el dinero
                miJugador.sumarDinero(precio);
                
                // restauramos el estilo del producto
                productoDiv.style.backgroundColor = "";
                productoDiv.classList.remove('agregado');
                event.target.textContent = "Añadir";
            }

            // actualizamos la vista del inventario y carrito
            actualizarInventarioVisual('#escena-2');
            actualizarCarrito();
            actualizarDineroEnMercado();
        });
    }
}

// funcion que actualiza las estadisticas del jugador en la escena 3
function actualizarEstadisticasJugador() {
    const esc3 = document.querySelector('#escena-3');
    const infoJugador = esc3.querySelector('.info-jugador');
    const parrafos = infoJugador.querySelectorAll('p');
    
    // actualizamos vida, ataque y defensa con los bonus de los objetos
    if (parrafos.length >= 3) {
        parrafos[0].textContent = "Vida: " + miJugador.vidaTotal();
        parrafos[1].textContent = "Ataque: " + miJugador.ataqueTotal();
        parrafos[2].textContent = "Defensa: " + miJugador.defensaTotal();
    }
    
    actualizarInventarioVisual('#escena-3');
}

// funcion que muestra los turnos del combate con un delay entre cada uno
function mostrarTurnosConDelay(turnos, contenedor, callback) {
    let indiceTurno = 0;
    
    // funcion recursiva que muestra el siguiente turno
    function mostrarSiguienteTurno() {
        if (indiceTurno < turnos.length) {
            // creamos un parrafo para cada turno
            const p = document.createElement('p');
            p.textContent = turnos[indiceTurno];
            contenedor.appendChild(p);
            
            // hacemos scroll automatico hacia abajo
            contenedor.scrollTop = contenedor.scrollHeight;
            
            indiceTurno = indiceTurno + 1;
            
            // mostramos el siguiente turno despues de 600ms
            setTimeout(mostrarSiguienteTurno, 600);
        } else {
            // cuando terminan todos los turnos, ejecutamos el callback
            if (callback) {
                setTimeout(callback, 300);
            }
        }
    }
    
    mostrarSiguienteTurno();
}

// funcion que ejecuta la batalla entre el jugador y el enemigo actual
function ejecutarBatalla() {
    const escena5 = document.querySelector('#escena-5');
    const batallaDiv = escena5.querySelector('.batalla');
    const pGanador = escena5.querySelector('p');
    const botonBatalla = document.getElementById('btn-siguiente-batalla');
    
    // ocultamos el ganador y el boton mientras se ejecuta la batalla
    pGanador.style.display = "none";
    botonBatalla.style.display = "none";
    
    // limpiamos las imagenes anteriores si las hay
    const imagenesExistentes = batallaDiv.querySelectorAll('img');
    for (let i = 0; i < imagenesExistentes.length; i++) {
        imagenesExistentes[i].remove();
    }
    
    // limpiamos los turnos anteriores si los hay
    let divTurnos = escena5.querySelector('.turnos');
    if (divTurnos) {
        divTurnos.remove();
    }
    
    // creamos las imagenes del enemigo y el jugador para la batalla
    const imgEnemigo = document.createElement('img');
    imgEnemigo.src = enemigos[enemigoActual].avatar;
    imgEnemigo.alt = enemigos[enemigoActual].nombre;
    imgEnemigo.className = "img-enemigo-batalla";
    
    const imgJugador = document.createElement('img');
    imgJugador.src = miJugador.avatar;
    imgJugador.alt = miJugador.nombre;
    imgJugador.className = "img-jugador-batalla";
    
    // añadimos las imagenes al div de batalla
    batallaDiv.appendChild(imgEnemigo);
    batallaDiv.appendChild(imgJugador);
    
    // esperamos 2 segundos antes de iniciar el combate (para ver la animacion)
    setTimeout(function() {
        // ejecutamos el combate
        const resultado = combate(miJugador, enemigos[enemigoActual]);
        
        // si el jugador gano, sumamos los puntos y el dinero
        if (resultado.ganador === miJugador.nombre) {
            miJugador.sumarPuntos(resultado.puntos);
            miJugador.sumarDinero(resultado.dinero);
        }
        
        // creamos un div para mostrar los turnos
        const divTurnos = document.createElement('div');
        divTurnos.className = "turnos";
        divTurnos.innerHTML = "<h3>Combate:</h3>";
        escena5.appendChild(divTurnos);
        
        // mostramos los turnos uno por uno con delay
        mostrarTurnosConDelay(resultado.turnos, divTurnos, function() {
            // cuando terminan los turnos, mostramos el resultado
            pGanador.textContent = "Ganador: " + resultado.ganador + " | Puntos: " + resultado.puntos + " | Dinero ganado: " + resultado.dinero;
            pGanador.style.display = "block";
            botonBatalla.style.display = "block";
            
            enemigoActual = enemigoActual + 1; // pasamos al siguiente enemigo
            
            // cambiamos el texto del boton segun si quedan mas enemigos
            if (enemigoActual < enemigos.length) {
                botonBatalla.textContent = "Siguiente Batalla";
            } else {
                botonBatalla.textContent = "Ver Resultado Final";
            }
        });
        
    }, 2000);
}

// funcion que muestra el resultado final del juego
function mostrarResultadoFinal() {
    const esc6 = document.querySelector('#escena-6');
    
    // sumamos los puntos de batalla mas el dinero restante
    const puntuacionFinal = miJugador.puntos + miJugador.dinero;
    
    // calculamos el rango del jugador segun sus puntos
    const rango = distinguirJugador(puntuacionFinal);
    
    // mostramos el rango
    const h2 = esc6.querySelector('h2');
    h2.textContent = "Rango: " + rango;
    
    // mostramos los puntos totales
    const h1 = esc6.querySelector('h1');
    h1.textContent = "Resultado Final - Puntos: " + puntuacionFinal + " (Puntos: " + miJugador.puntos + " + Monedas: " + miJugador.dinero + ")";
    
    // guardamos en el ranking
    guardarEnRanking(miJugador.nombre, puntuacionFinal, miJugador.dinero);
    
    // lanzamos confetti despues de 300ms
    setTimeout(function() {
        lanzarConfetti();
    }, 300);
}

// funcion que lanza confetti de celebracion
function lanzarConfetti() {
    const duracion = 3000; // 3 segundos
    const fin = Date.now() + duracion;

    // cada 100ms lanzamos confetti desde ambos lados
    const intervalo = setInterval(function() {
        const tiempoRestante = fin - Date.now();

        if (tiempoRestante <= 0) {
            clearInterval(intervalo); // paramos cuando se acaba el tiempo
            return;
        }

        // confetti desde la izquierda
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        
        // confetti desde la derecha
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });
    }, 100);
}

// funcion para reiniciar el juego (recarga la pagina)
function reiniciarJuego() {
    location.reload();
}

// ====== FUNCIONES PARA EL FORMULARIO ======

// funcion para validar el nombre con expresion regular
function validarNombre(nombre) {
    // primera letra mayuscula, solo letras y espacios, maximo 20 caracteres
    const regex = /^[A-ZÁÉÍÓÚÑ][a-záéíóúñA-ZÁÉÍÓÚÑ ]{0,19}$/;
    
    // no permitimos solo espacios en blanco
    if (nombre.trim() === "") {
        return false;
    }
    
    // no permitimos espacios al inicio o final
    if (nombre.trim().length !== nombre.length) {
        return false;
    }
    
    return regex.test(nombre);
}

// funcion para configurar el formulario de creacion de personaje
function configurarFormulario() {
    const inputNombre = document.getElementById('nombre-jugador');
    const inputAtaque = document.getElementById('ataque-jugador');
    const inputDefensa = document.getElementById('defensa-jugador');
    const inputVida = document.getElementById('vida-jugador');
    const spanPuntosRestantes = document.getElementById('puntos-restantes');
    const errorNombre = document.getElementById('error-nombre');
    
    const botonesIncrementar = document.querySelectorAll('.btn-incrementar');
    const botonesDecrementar = document.querySelectorAll('.btn-decrementar');
    
    // funcion para calcular cuantos puntos quedan disponibles
    function calcularPuntosRestantes() {
        const ataque = parseInt(inputAtaque.value);
        const defensa = parseInt(inputDefensa.value);
        const vida = parseInt(inputVida.value);
        
        const puntosUsados = ataque + defensa + (vida - 100);
        return 10 - puntosUsados;
    }
    
    // funcion para actualizar visualmente los puntos restantes
    function actualizarPuntosRestantes() {
        const puntosRestantes = calcularPuntosRestantes();
        spanPuntosRestantes.textContent = puntosRestantes;
        
        if (puntosRestantes < 0) {
            spanPuntosRestantes.style.color = "#ff6b6b";
        } else {
            spanPuntosRestantes.style.color = "#00ff00";
        }
    }
    
    // configuramos los botones de incrementar
    for (let i = 0; i < botonesIncrementar.length; i++) {
        botonesIncrementar[i].addEventListener('click', function(event) {
            const campo = event.target.getAttribute('data-campo');
            const puntosRestantes = calcularPuntosRestantes();
            
            // solo permitimos incrementar si quedan puntos
            if (puntosRestantes <= 0) {
                return;
            }
            
            if (campo === "ataque") {
                const valorActual = parseInt(inputAtaque.value);
                inputAtaque.value = valorActual + 1;
            } else if (campo === "defensa") {
                const valorActual = parseInt(inputDefensa.value);
                inputDefensa.value = valorActual + 1;
            } else if (campo === "vida") {
                const valorActual = parseInt(inputVida.value);
                inputVida.value = valorActual + 1;
            }
            
            actualizarPuntosRestantes();
        });
    }
    
    // configuramos los botones de decrementar
    for (let i = 0; i < botonesDecrementar.length; i++) {
        botonesDecrementar[i].addEventListener('click', function(event) {
            const campo = event.target.getAttribute('data-campo');
            
            if (campo === "ataque") {
                const valorActual = parseInt(inputAtaque.value);
                if (valorActual > 0) {
                    inputAtaque.value = valorActual - 1;
                }
            } else if (campo === "defensa") {
                const valorActual = parseInt(inputDefensa.value);
                if (valorActual > 0) {
                    inputDefensa.value = valorActual - 1;
                }
            } else if (campo === "vida") {
                const valorActual = parseInt(inputVida.value);
                // la vida no puede bajar de 100
                if (valorActual > 100) {
                    inputVida.value = valorActual - 1;
                }
            }
            
            actualizarPuntosRestantes();
        });
    }
    
    // validacion en tiempo real del nombre
    inputNombre.addEventListener('input', function() {
        const nombre = inputNombre.value;
        
        if (nombre === "") {
            errorNombre.textContent = "";
            return;
        }
        
        if (!validarNombre(nombre)) {
            errorNombre.textContent = "Nombre inválido (máx 20 caracteres, primera letra mayúscula)";
            errorNombre.style.color = "#ff6b6b";
        } else {
            errorNombre.textContent = "✓ Nombre válido";
            errorNombre.style.color = "#00ff00";
        }
    });
}

// funcion para crear el jugador desde los datos del formulario
function crearJugadorDesdeFormulario() {
    const inputNombre = document.getElementById('nombre-jugador');
    const inputAtaque = document.getElementById('ataque-jugador');
    const inputDefensa = document.getElementById('defensa-jugador');
    const inputVida = document.getElementById('vida-jugador');
    
    const nombre = inputNombre.value;
    const ataque = parseInt(inputAtaque.value);
    const defensa = parseInt(inputDefensa.value);
    const vida = parseInt(inputVida.value);
    
    // validamos el nombre
    if (!validarNombre(nombre)) {
        alert('El nombre no es válido');
        return false;
    }
    
    // validamos la vida minima
    if (vida < 100) {
        alert('La vida no puede ser inferior a 100');
        return false;
    }
    
    // validamos que no se hayan usado mas de 10 puntos
    const puntosUsados = ataque + defensa + (vida - 100);
    if (puntosUsados > 10) {
        alert('Has usado más de 10 puntos');
        return false;
    }
    
    // validamos que no haya valores negativos
    if (ataque < 0 || defensa < 0) {
        alert('El ataque y la defensa no pueden ser negativos');
        return false;
    }
    
    // creamos el jugador
    miJugador = new jugador(nombre, "imagenes/personajes/mia.png", ataque, defensa, vida);
    
    // actualizamos los datos en la escena 1
    actualizarDatosJugadorEnEscena1();
    
    return true;
}

// funcion para actualizar los datos del jugador en la escena 1
function actualizarDatosJugadorEnEscena1() {
    const escena1 = document.querySelector('#escena-1');
    const infoJugador = escena1.querySelector('.info-jugador');
    
    // actualizamos el nombre
    const h2 = infoJugador.querySelector('h2');
    h2.textContent = miJugador.nombre;
    
    // actualizamos las estadisticas
    const parrafos = infoJugador.querySelectorAll('p');
    if (parrafos.length >= 3) {
        parrafos[0].textContent = "Vida: " + miJugador.vida;
        parrafos[1].textContent = "Ataque: " + miJugador.ataqueBase;
        parrafos[2].textContent = "Defensa: " + miJugador.defensaBase;
    }
}

// funcion para actualizar el dinero mostrado en el mercado
function actualizarDineroEnMercado() {
    let divDinero = document.querySelector('#escena-2 .dinero-jugador');
    
    // si no existe el div, lo creamos
    if (!divDinero) {
        divDinero = document.createElement('div');
        divDinero.className = 'dinero-jugador';
        
        const titulo = document.querySelector('#escena-2 h1');
        titulo.insertAdjacentElement('afterend', divDinero);
    }
    
    // actualizamos el dinero
    divDinero.innerHTML = '<p style="font-size: 1.3em; text-align: center; margin: 15px 0;">💰 Dinero disponible: ' + miJugador.dinero + ' monedas</p>';
}

// ====== CONFIGURACION DE NAVEGACION ENTRE ESCENAS ======

// Boton: Escena 0 -> Escena 1 (Crear Personaje)
const btnCrearJugador = document.getElementById('btn-crear-jugador');
if (btnCrearJugador) {
    btnCrearJugador.addEventListener('click', function() {
        if (crearJugadorDesdeFormulario()) {
            mostrarEscena('escena-1');
            actualizarInventarioVisual('#escena-1');
        }
    });
}

// Boton: Escena 1 -> Escena 2 (Ir al Mercado)
const btnToEscena2 = document.getElementById('btn-to-escena-2');
if (btnToEscena2) {
    btnToEscena2.addEventListener('click', function() {
        mostrarEscena('escena-2');
        inicializarMercado();
        actualizarDineroEnMercado();
    });
}

// Boton: Escena 2 -> Escena 3 (Continuar con validacion)
const btnToEscena3 = document.getElementById('btn-to-escena-3');
if (btnToEscena3) {
    btnToEscena3.addEventListener('click', function() {
        // validacion: el jugador debe tener al menos un objeto
        if (miJugador.inventario.length === 0) {
            alert('¡Debes comprar al menos un objeto antes de continuar!');
            return;
        }
        
        actualizarEstadisticasJugador();
        mostrarEscena('escena-3');
    });
}

// Boton: Escena 3 -> Escena 4 (Ver Enemigos)
const btnToEscena4 = document.getElementById('btn-to-escena-4');
if (btnToEscena4) {
    btnToEscena4.addEventListener('click', function() {
        mostrarEscena('escena-4');
    });
}

// Boton: Escena 4 -> Escena 5 (Comenzar Batalla)
const btnToEscena5 = document.getElementById('btn-to-escena-5');
if (btnToEscena5) {
    btnToEscena5.addEventListener('click', function() {
        mostrarEscena('escena-5');
        ejecutarBatalla();
    });
}

// Boton: Escena 5 -> Siguiente batalla o Resultado Final
const btnSiguienteBatalla = document.getElementById('btn-siguiente-batalla');
if (btnSiguienteBatalla) {
    btnSiguienteBatalla.addEventListener('click', function() {
        if (enemigoActual < enemigos.length) {
            // hay mas enemigos, ejecutamos otra batalla
            ejecutarBatalla();
        } else {
            // no hay mas enemigos, mostramos resultado final
            mostrarResultadoFinal();
            mostrarEscena('escena-6');
        }
    });
}

// Boton: Ver Ranking en consola
const btnVerRanking = document.getElementById('btn-ver-ranking');
if (btnVerRanking) {
    btnVerRanking.addEventListener('click', function() {
        mostrarRankingConsola();
        alert('¡Ranking mostrado en la consola! Abre la consola del navegador (F12) para verlo.');
    });
}

// Boton: Escena 6 -> Reiniciar juego
const btnReiniciar = document.getElementById('btn-reiniciar');
if (btnReiniciar) {
    btnReiniciar.addEventListener('click', function() {
        reiniciarJuego();
    });
}

// ====== INICIALIZACION DEL JUEGO ======
mostrarEscena('escena-0'); // empezamos en el formulario
configurarFormulario();
configurarMercado();
configurarBuscador();
