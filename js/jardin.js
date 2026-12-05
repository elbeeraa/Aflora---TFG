/*BOTONES*/
let botonAbrirTienda = document.getElementById("botonAbrirTienda");

/*PANTALLAS*/
let pantallaTienda = document.querySelector(".contenedor-tienda");
let pantallaMenu = document.querySelector(".menu-lateral");
/*ACCIONES*/
botonAbrirTienda.addEventListener("click", function(e){
    pantallaTienda.style.display = "block";
    pantallaMenu.style.display = "none";
});