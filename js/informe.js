function mostrarSeccion(id){

    document.querySelectorAll('.contenido-doc')
        .forEach(sec => sec.classList.remove('active'));

    document.getElementById(id)
        .classList.add('active');
}