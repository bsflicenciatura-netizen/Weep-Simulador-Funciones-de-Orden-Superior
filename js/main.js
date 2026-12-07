// Colección de productos disponibles en Weep-Indumentaria

console.log("Bienvenido a Weep-Indumentaria");
console.log("Sistema de ventas iniciado correctamente");


 // Clase que representa los productos de la tienda
class Producto {

    // Constructor para inicializar las propiedades
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

// Método para vender productos y actualizar el stock
vender(cantidad) {

    if (cantidad > 0 && Number.isInteger(cantidad) && cantidad <= this.stock) {

        this.stock = this.stock - cantidad;

        return true;

    }

    return false;
}
}

// Creamos tres productos utilizando la clase Producto
const remera = new Producto(1, "Remera retro", 15000, 10);
const campera = new Producto(2, "Campera vintage", 35000, 5);
const pantalon = new Producto(3, "Pantalón clásico", 25000, 8);



// Creamos productos adicionales
const buzo = new Producto(4, "Buzo oversize", 28000, 6);
const camisa = new Producto(5, "Camisa retro", 22000, 4);

// Creamos el inventario con todos los productos
const productosEnStock = [
    remera,
    campera,
    pantalon,
    buzo,
    camisa
];

console.log("Productos registrados:");
console.log(productosEnStock);



// ==========================================
// MODIFICACIÓN DEL INVENTARIO
// ==========================================

// Agregamos un producto al final
productosEnStock.push(
    new Producto(6, "Zapatillas retro", 45000, 3)
);

// Agregamos un producto al principio
productosEnStock.unshift(
    new Producto(7, "Campera de cuero", 60000, 2)
);

// Eliminamos el último producto
const productoEliminado = productosEnStock.pop();

console.log("Se ha eliminado el producto: " + productoEliminado.nombre);

console.log("Inventario después de las modificaciones:");
console.log(productosEnStock);

// ==========================================
//  ACTUALIZACIÓN POR ÍNDICE
// ==========================================

// Reemplazamos un producto del inventario
productosEnStock.splice(
    2,
    1,
    new Producto(8, "Campera vintage premium", 40000, 7)
);

console.log("Inventario actualizado:");
console.log(productosEnStock);



// ==========================================
//  REPORTE ITERATIVO DEL INVENTARIO
// ==========================================

function listarStock(lista) {

    console.log("--- STOCK ACTUAL DE WEEP-INDUMENTARIA ---");

    for (const producto of lista) {

        console.log("ID: " + producto.id);
        console.log("Producto: " + producto.nombre);
        console.log("Precio: $" + producto.precio);
        console.log("Stock disponible: " + producto.stock);
        console.log("-----------------------------");

    }

    console.log("Total de productos: " + lista.length);

}

// ==========================================
// MOSTRAR PRODUCTOS PARA LA VENTA
// ==========================================

function mostrarMenuProductos(lista) {
    let menu = "PRODUCTOS DISPONIBLES EN WEEP-INDUMENTARIA\n\n";

    for (const producto of lista) {
        menu +=
            "ID: " + producto.id +
            " | " + producto.nombre +
            " | Precio: $" + producto.precio +
            " | Stock: " + producto.stock + "\n";
    }

    menu += "\nIngresá el ID del producto que querés comprar.";
    menu += "\nIngresá 0 para cancelar la compra.";

    return menu;
}

// Ejecutamos la función
// Mostramos el inventario inicial
listarStock(productosEnStock);


// ==========================================
// PRE-ENTREGA 6: FUNCIONES DE ORDEN SUPERIOR
// ==========================================

// 1. BUSCAR PRODUCTO POR ID (FIND)


function buscarProductoPorId(lista) {

    let idBuscado = Number(
        prompt("Ingresá el ID del producto que deseas buscar:")
    );

    if (!Number.isInteger(idBuscado) || idBuscado <= 0) {

        console.log("ID inválido.");
        alert("Ingresá un ID válido.");

        return;
    }

    const productoEncontrado = lista.find(
        producto => producto.id === idBuscado
    );

    if (productoEncontrado) {

        console.log("--- PRODUCTO ENCONTRADO ---");
        console.log(productoEncontrado);

        alert(
            "Producto encontrado:\n" +
            productoEncontrado.nombre +
            "\nPrecio: $" + productoEncontrado.precio +
            "\nStock: " + productoEncontrado.stock
        );

    } else {

        console.log("No se encontró ningún producto con ese ID.");
        alert("No existe un producto con ese ID.");

    }
}



// 2. FILTRAR PRODUCTOS DISPONIBLES (FILTER)


function filtrarProductosDisponibles(lista) {

    let opcionFiltro = Number(prompt(
        "CONSULTAR INVENTARIO\n\n" +
        "1. Productos disponibles\n" +
        "2. Productos con precio superior a $30000"
    ));

    let productosFiltrados;

    if (opcionFiltro === 1) {

        productosFiltrados = lista.filter(
            producto => producto.stock > 0
        );

    } else if (opcionFiltro === 2) {

        productosFiltrados = lista.filter(
            producto => producto.precio > 30000
        );

    } else {

        alert("Opción inválida.");
        return;
    }

    console.log("--- RESULTADO DE LA BÚSQUEDA ---");
    console.log(productosFiltrados);

    console.log("Productos encontrados: " + productosFiltrados.length);
    alert("Se encontraron " + productosFiltrados.length + " productos. Revisá la consola para ver los resultados.");
}



// 3. TRANSFORMAR INFORMACIÓN (MAP)

function generarReporteDeProductos(lista) {

    const reporteProductos = lista.map(producto => {

        return {
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            stock: producto.stock,
            valorEnStock: producto.precio * producto.stock
        };

    });

    console.log("--- REPORTE DE PRODUCTOS ---");
    console.log(reporteProductos);

}


// 4. CALCULAR VALOR TOTAL DEL INVENTARIO (REDUCE)

function calcularValorInventario(lista) {

    const valorTotal = lista.reduce(
        (acumulador, producto) => {
            return acumulador + (producto.precio * producto.stock);
        },
        0
    );

    console.log("--- VALOR TOTAL DEL INVENTARIO ---");
    console.log("Valor total: $" + valorTotal);

}


const calcularTotal = (precio, cantidad) => {
    return precio * cantidad;
};


// ==========================================
//  SISTEMA DE VENTAS
// ==========================================


 // ==========================================
 // PRE-ENTREGA 6: MENU PRINCIPAL
 // ==========================================

let continuarSimulador = true;

while (continuarSimulador) {

    let opcion = Number(prompt(
        "WEEP-INDUMENTARIA\n\n" +
        "1. Realizar una compra\n" +
        "2. Buscar producto por ID\n" +
        "3. Consultar productos disponibles\n" +
        "4. Generar reporte de productos\n" +
        "5. Calcular valor total del inventario\n" +
        "6. Mostrar inventario completo\n" +
        "0. Finalizar simulador\n\n" +
        "Seleccioná una opción:"
    ));

    switch (opcion) {

        case 1: {

            let idSeleccionado = Number(
                prompt(mostrarMenuProductos(productosEnStock))
            );

            const productoSeleccionado = productosEnStock.find(
                producto => producto.id === idSeleccionado
            );

            if (idSeleccionado === 0) {

    console.log("Compra cancelada.");

} else if (productoSeleccionado) {

                let cantidadVenta = Number(
                    prompt("¿Cuántas unidades de " +
                    productoSeleccionado.nombre + " desea comprar?")
                );

                if (productoSeleccionado.vender(cantidadVenta)) {

                    let importeVenta = calcularTotal(
                        productoSeleccionado.precio,
                        cantidadVenta
                    );

                    console.log("Venta realizada correctamente");
                    console.log("Producto: " + productoSeleccionado.nombre);
                    console.log("Cantidad: " + cantidadVenta);
                    console.log("Total: $" + importeVenta);
                    console.log("Stock restante: " + productoSeleccionado.stock);

                    alert(
                        "¡Venta realizada correctamente!\n\n" +
                        "Producto: " + productoSeleccionado.nombre + "\n" +
                        "Cantidad: " + cantidadVenta + "\n" +
                        "Total: $" + importeVenta + "\n" +
                        "Stock restante: " + productoSeleccionado.stock
                    );

                } else {

                    alert("Cantidad inválida o stock insuficiente.");
                    console.log("Venta no realizada.");

                }

            } else if (idSeleccionado !== 0) {

                alert("Producto inexistente.");
                console.log("ID de producto inexistente.");

            }

            break;
        }

        case 2:
            buscarProductoPorId(productosEnStock);
            break;

        case 3:
            filtrarProductosDisponibles(productosEnStock);
            break;

        case 4:
            generarReporteDeProductos(productosEnStock);
            break;

        case 5:
            calcularValorInventario(productosEnStock);
            break;

        case 6:
            listarStock(productosEnStock);
            break;

        case 0:
            continuarSimulador = false;
            break;

        default:
            alert("Opción inválida. Seleccioná una opción del menú.");
            console.log("Opción inválida.");
            break;
    }
}

// ==========================================
// FINALIZACIÓN DEL SIMULADOR
// ==========================================

console.log("Inventario final:");
listarStock(productosEnStock);

console.log("Simulador finalizado");

alert("Simulador finalizado. ¡Gracias por comprar en Weep-Indumentaria!");
