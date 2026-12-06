/*BOTONES*/
let botonAbrirTienda = document.getElementById("botonAbrirTienda");

/*PANTALLAS*/
let pantallaTienda = document.querySelector(".contenedor-tienda");
let pantallaMenu = document.querySelector(".menu-lateral");
let pantallaInventario = document.querySelector(".contenedor-inventario");

/*ACCIONES*/
botonAbrirTienda.addEventListener("click", function(e){
    pantallaTienda.classList.remove("oculto");
    pantallaMenu.classList.add("oculto");
});

botonAbrirInventario.addEventListener("click", function(e){
    pantallaInventario.classList.remove("oculto");
    pantallaMenu.classList.add("oculto");
});