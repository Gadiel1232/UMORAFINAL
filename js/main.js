function cambiarImagen(imagen,titulo,descripcion){

    document.getElementById("module-image").src =
    "assets/screenshots/" + imagen;

    document.getElementById("module-title").textContent =
    titulo;

    document.getElementById("module-description").textContent =
    descripcion;
}

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

    const target = +counter.getAttribute('data-target');

    let current = 0;

    const updateCounter = () => {

        const increment = target / 100;

        if(current < target){

            current += increment;

            if(target > 1000){

                counter.innerText =
                '+' + Math.floor(current).toLocaleString();
            }else{

                counter.innerText =
                Math.floor(current);
            }

            requestAnimationFrame(updateCounter);

        }else{

            if(target === 95){

                counter.innerText = '95%';

            }else{

                counter.innerText =
                '+' + target.toLocaleString();
            }
        }
    };

    updateCounter();
});