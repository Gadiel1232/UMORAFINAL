const imagenes = [

"inicio.png",
"inventario.png",
"materia-prima.png",
"produccion.png",
"ventas.png",
"trabajos.png",
"clientes.png",
"predicciones.png",
"reportes.png",
"noticias.png",
"asistente.png",
"configuracion.png"

];

let actual = 0;

function mostrar(){

    document.getElementById("demo-image").src =
    "assets/screenshots/" + imagenes[actual];

}

function siguiente(){

    if(actual < imagenes.length - 1){

        actual++;

        mostrar();

    }

}

function anterior(){

    if(actual > 0){

        actual--;

        mostrar();

    }

}