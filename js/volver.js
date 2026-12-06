let grupoBotonesVolver = document.querySelectorAll(".boton-volver");

grupoBotonesVolver.forEach(botonVolverMenu => {
    botonVolverMenu.addEventListener("click", function(e){
        let pantallaMenu = document.querySelector(".menu-lateral");
        pantallaMenu.classList.remove("oculto");
        botonVolverMenu.parentElement.classList.add("oculto");
    });
});


