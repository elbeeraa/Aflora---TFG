/*BOTONES*/
let botonAbrirTienda = document.getElementById("botonAbrirTienda");
let botonAbrirInventario = document.getElementById("botonAbrirInventario");
let botonAbrirPerfil = document.getElementById("botonAbrirPerfil");

/*PANTALLAS*/
let pantallaTienda = document.querySelector(".contenedor-tienda");
let pantallaMenu = document.querySelector(".menu-lateral");
let pantallaInventario = document.querySelector(".contenedor-inventario");
let pantallaPerfil = document.querySelector(".contenedor-perfil");


/*ACCIONES BOTONES MENU*/
botonAbrirTienda.addEventListener("click", function(e){
    pantallaTienda.classList.remove("oculto");
    pantallaMenu.classList.add("oculto");
});

botonAbrirInventario.addEventListener("click", function(e){
    pantallaInventario.classList.remove("oculto");
    pantallaMenu.classList.add("oculto");
});

botonAbrirPerfil.addEventListener("click", function(e){
    pantallaPerfil.classList.remove("oculto");
    pantallaMenu.classList.add("oculto");
});